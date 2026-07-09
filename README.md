# Neon Tic-Tac-Toe

A real-time multiplayer Tic-Tac-Toe game built on the **MERN** stack (MongoDB, Express, React, Node.js) with **Socket.IO** for live gameplay, plus a **React Native (Expo)** mobile client that talks to the same backend. Dark, neon blue-vs-red visual theme.

Developed by **Toofan Singh**.

---

## Why this project

Tic-Tac-Toe is a small, well-known game on purpose — it keeps the *rules* simple so the project can focus on demonstrating real full-stack skills instead of game-design complexity:

- A Node/Express API + MongoDB persistence layer
- Real-time, room-based multiplayer with Socket.IO (not just local two-player)
- One shared backend serving two different frontends: a React web app and a React Native mobile app
- Clean separation of concerns (game rules, socket handling, REST routes, UI) that's easy to read in a code review

## Features

- Create a room and share a 5-character room code, or join an existing one
- Live two-player gameplay — moves sync instantly over WebSockets
- Turn indicator, win/draw detection, and a glowing highlight on the winning line
- Rematch without leaving the room
- Finished games are saved to MongoDB (`GET /api/games` returns the last 20 matches) — a simple, honest way to prove the persistence layer actually works
- Same game logic and neon dark theme on both web and mobile

## Tech stack

| Layer      | Tech                                             |
|------------|---------------------------------------------------|
| Frontend   | React 18 (Vite), Socket.IO client                 |
| Mobile     | React Native (Expo), Socket.IO client             |
| Backend    | Node.js, Express, Socket.IO                       |
| Database   | MongoDB with Mongoose                             |
| Styling    | Plain CSS with custom properties (web), StyleSheet API (mobile) |

## Architecture

```
tic-tac-toe-mern/
├── server/     Express + Socket.IO API, MongoDB models, game logic
├── web/        React (Vite) web client
└── mobile/     React Native (Expo) mobile client
```

Game state for each room lives in memory on the server (a `Map` keyed by room code) while a match is in progress — this keeps moves fast with no database round-trip per turn. Once a game finishes, the final board and result are written to MongoDB. That's a deliberate tradeoff: instant gameplay, durable history.

```
 Web  ──┐
        ├── Socket.IO ── Express server ── MongoDB (finished games)
Mobile ─┘
```

## Getting started

### 1. Backend

```bash
cd server
cp .env.example .env   # adjust MONGO_URI if needed
npm install
npm run dev             # http://localhost:5000
```

Requires a running MongoDB instance (local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster — just paste the connection string into `MONGO_URI`).

### 2. Web client

```bash
cd web
cp .env.example .env    # point VITE_SERVER_URL at your server if not localhost
npm install
npm run dev              # http://localhost:5173
```

Open two browser windows (or one normal + one incognito) to play against yourself locally: create a room in one, copy the room code, join from the other.

### 3. Mobile client (Expo)

```bash
cd mobile
npm install
npm start
```

Update `SERVER_URL` in `mobile/src/socket.js` to your machine's LAN IP (e.g. `http://192.168.1.24:5000`) if you're testing on a physical device via Expo Go, since `localhost` only resolves correctly inside a simulator.

## How the multiplayer flow works

1. Player A calls `room:create` → server generates a room code, assigns them `X`, and returns the code.
2. Player A shares the code with Player B, who calls `room:join` → gets assigned `O`.
3. Every move is sent as `game:move { roomId, index }`. The server validates whose turn it is and whether the cell is free, updates the shared board, checks for a winner, and broadcasts `room:update` to both players.
4. On a finished game (win or draw), the server persists the result to MongoDB and either player can trigger `game:rematch` to reset the board without leaving the room.

## Possible next steps

- User accounts + persistent win/loss stats per player
- A public leaderboard page fed by the existing `/api/games` history
- Spectator mode for extra viewers in a room
- Deploy: server on Render/Railway, web on Vercel/Netlify, mobile via EAS Build

## License

MIT — feel free to fork and adapt for your own portfolio.

# Neon Tic-Tac-Toe

🎮 **[Play it live](https://neon-tic-tac-toe-blue.vercel.app)**

A real-time multiplayer Tic-Tac-Toe game built on the **MERN** stack...