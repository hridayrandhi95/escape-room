// Game content — edit story and clues to add your personal touches (dates, places, inside jokes).

export const STORY = {
  title: 'Escape to Each Other',
  intro: 'You\'re in different places, but the same mystery. Work together to find the code that brings you together.',
  ending: 'You found each other. The code was always: together.',
}

// Asymmetric: P1 has cipher key, P2 has encoded message. Decoded = "COME TOGETHER"
export const CIPHER = {
  player1Title: 'Cipher key (share with your partner)',
  player1Clue: 'A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10, K=11, L=12, M=13, N=14, O=15, P=16, Q=17, R=18, S=19, T=20, U=21, V=22, W=23, X=24, Y=25, Z=26. Use hyphen for space.',
  player2Title: 'Encoded message (your partner has the key)',
  player2Clue: '3-15-13-5 20-15-7-5-20-8-5-18',
  solution: 'COME TOGETHER',
  reward: 'first_code',
}

// Split room: P1 sees locked box, P2 has "key" in inventory. When P2 uses key, box opens for both.
export const KEY_PUZZLE = {
  player1Title: 'Locked box',
  player1Clue: 'A small box is locked. Inscribed: "Your partner holds the key."',
  player2Title: 'Your pocket',
  player2Clue: 'You have a small key. Tell your partner you\'re ready — then use the key when they ask.',
  solutionItem: 'key_used',
  reward: 'photo_half_1', // P1 gets this in shared; P2 gets photo_half_2
}

// Sync: both must press "Ready" within 5 seconds.
export const SYNC_PUZZLE = {
  instruction: 'When you\'re both ready, press the button. You must press within 5 seconds of each other.',
  windowSeconds: 5,
  reward: 'final_door',
}

// Inventory item descriptions (for shared + personal)
export const ITEMS = {
  first_code: { name: 'First code', description: '“Come together”', shared: true },
  key_used: { name: 'Key used', description: 'The box is open.', shared: true },
  photo_half_1: { name: 'Photo (half)', description: 'Your half of the photo.', shared: true },
  photo_half_2: { name: 'Photo (half)', description: 'Their half of the photo.', shared: true },
  final_door: { name: 'Final door', description: 'You did it together.', shared: true },
}
