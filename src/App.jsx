import { useState } from 'react'
import Lobby from './components/Lobby'
import Game from './components/Game'

export default function App() {
  const [roomId, setRoomId] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('room') || ''
  })
  const [playerNum, setPlayerNum] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const p = params.get('player')
    if (p === '1' || p === '2') return parseInt(p, 10)
    return null
  })

  if (roomId && playerNum) {
    return (
      <Game
        roomId={roomId}
        playerNum={playerNum}
        onLeave={() => {
          setRoomId('')
          setPlayerNum(null)
          window.history.replaceState({}, '', window.location.pathname)
        }}
      />
    )
  }

  return (
    <Lobby
      initialRoomFromUrl={roomId}
      onJoin={(id, player) => {
        setRoomId(id)
        setPlayerNum(player)
        const url = new URL(window.location.href)
        url.searchParams.set('room', id)
        url.searchParams.set('player', String(player))
        window.history.replaceState({}, '', url.toString())
      }}
    />
  )
}
