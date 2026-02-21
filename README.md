# Escape to Each Other — 2-Player Online Escape Room

A co-op escape room for two players (e.g. you and your partner) to play together online. Each player sees different clues; you must communicate to solve puzzles and escape.

## Features

- **Player 1 / Player 2 links** — One creates a room and gets a shareable link/code; the other joins.
- **Split views** — You see different “rooms” and clues; cooperation is required.
- **Asymmetric clues** — One has a cipher key, the other has the encoded message.
- **Synchronized action** — One puzzle requires both to press a button within 5 seconds.
- **Shared + personal inventory** — Some items are shared; the UI shows “your pocket” vs “shared.”
- **Personal touches** — Edit `src/data/puzzles.js` to change the story, clues, or add your own dates/inside jokes.

## Setup

### 1. Install dependencies

```bash
cd escape-room
npm install
```

### 2. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Enable **Realtime Database** (not Firestore). Choose a region.
3. In **Project settings** → **Your apps**, add a web app and copy the config object.

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set the Firebase config (use the same names as in `.env.example`):

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_DATABASE_URL`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

**Important:** Set Realtime Database rules so the game can read/write. In Firebase Console → Realtime Database → Rules, use:

```json
{
  "rules": {
    "rooms": {
      ".read": true,
      ".write": true
    }
  }
}
```

(For a public game this is permissive; you can tighten later with auth.)

### 4. Run the app

```bash
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`). Use one browser/tab as Player 1 (Create game), then open the “Player 2 link” in another tab or send it to your partner.

### 5. Deploy (optional)

Build and deploy the `dist` folder to Vercel, Netlify, or any static host:

```bash
npm run build
```

No server is needed; Firebase handles real-time sync.

## How to play

1. **Player 1:** Click “Create game (Player 1)”. Copy the room code or “Player 2 link.”
2. **Player 2:** Open the link or enter the room code and click “Join as Player 2.”
3. When both are in, the first puzzle appears. You’ll see different clues — talk (video call or chat) and work together.
4. Solve the cipher, then the key puzzle, then the synchronized button press to escape.

## Customize

- **Story and text:** Edit `src/data/puzzles.js` — change `STORY`, `CIPHER`, `KEY_PUZZLE`, `SYNC_PUZZLE`, and `ITEMS` to add your own theme, dates, or inside jokes.
- **Styling:** Edit `src/styles/index.css` and the component styles.

## Tech

- React + Vite
- Firebase Realtime Database for real-time state and Player 1/2 sync
