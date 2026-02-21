import { useState, useEffect, useCallback } from 'react'
import { ref, get, set, onValue, update } from 'firebase/database'
import { db } from '../firebase'

const defaultState = {
  phase: 'lobby', // lobby | cipher | key_puzzle | sync | end
  player1Connected: false,
  player2Connected: false,
  sharedInventory: [],
  player1Inventory: [],
  player2Inventory: [],
  cipherSolved: false,
  keyUsed: false,
  syncPlayer1ReadyAt: null,
  syncPlayer2ReadyAt: null,
  syncSolved: false,
}

export function useGameRoom(roomId, playerNum) {
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(!!roomId)
  const [error, setError] = useState(null)

  const roomRef = roomId ? ref(db, `rooms/${roomId}`) : null

  useEffect(() => {
    if (!roomRef) {
      setState(null)
      setLoading(false)
      return
    }
    setLoading(true)
    const unsub = onValue(roomRef, (snap) => {
      const data = snap.val()
      setState(data ? { ...defaultState, ...data } : null)
      setLoading(false)
    }, (err) => {
      setError(err.message)
      setLoading(false)
    })
    return () => unsub()
  }, [roomId])

  const updateRoom = useCallback((updates) => {
    if (!roomRef) return
    update(roomRef, updates)
  }, [roomRef])

  const createRoom = useCallback(async () => {
    const id = 'room_' + Math.random().toString(36).slice(2, 10)
    const roomRefNew = ref(db, `rooms/${id}`)
    await set(roomRefNew, { ...defaultState, [`player${playerNum}Connected`]: true })
    return id
  }, [playerNum])

  const joinRoom = useCallback(async (id) => {
    const roomRef = ref(db, `rooms/${id}`)
    const snap = await get(roomRef)
    if (!snap.exists()) return { error: 'Room not found' }
    await update(roomRef, { [`player${playerNum}Connected`]: true })
    return { roomId: id }
  }, [playerNum])

  const markConnected = useCallback(() => {
    if (!roomRef) return
    updateRoom({ [`player${playerNum}Connected`]: true })
  }, [roomRef, playerNum, updateRoom])

  const solveCipher = useCallback(() => {
    if (!roomRef) return
    updateRoom({
      cipherSolved: true,
      phase: 'key_puzzle',
      sharedInventory: [...(state?.sharedInventory || []), 'first_code'],
    })
  }, [roomRef, state?.sharedInventory, updateRoom])

  const useKey = useCallback(() => {
    if (!roomRef || state?.keyUsed) return
    updateRoom({
      keyUsed: true,
      phase: 'sync',
      sharedInventory: [...(state?.sharedInventory || []), 'key_used', 'photo_half_1', 'photo_half_2'],
    })
  }, [roomRef, state?.keyUsed, state?.sharedInventory, updateRoom])

  const pressSync = useCallback(() => {
    if (!roomRef) return
    const key = `syncPlayer${playerNum}ReadyAt`
    const now = Date.now()
    const otherKey = playerNum === 1 ? 'syncPlayer2ReadyAt' : 'syncPlayer1ReadyAt'
    const otherTime = state?.[otherKey]
    const windowMs = 5000
    if (otherTime != null && Math.abs(now - otherTime) <= windowMs) {
      updateRoom({
        [key]: now,
        syncSolved: true,
        phase: 'end',
        sharedInventory: [...(state?.sharedInventory || []), 'final_door'],
      })
    } else {
      updateRoom({ [key]: now })
    }
  }, [roomRef, playerNum, state?.[playerNum === 1 ? 'syncPlayer2ReadyAt' : 'syncPlayer1ReadyAt'], state?.sharedInventory, updateRoom])

  const resetSyncTimers = useCallback(() => {
    if (!roomRef) return
    updateRoom({ syncPlayer1ReadyAt: null, syncPlayer2ReadyAt: null })
  }, [roomRef, updateRoom])

  return {
    state,
    loading,
    error,
    roomId,
    createRoom,
    joinRoom,
    markConnected,
    updateRoom,
    solveCipher,
    useKey,
    pressSync,
    resetSyncTimers,
  }
}
