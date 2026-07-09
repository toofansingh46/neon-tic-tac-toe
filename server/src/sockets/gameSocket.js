const { customAlphabet } = require("nanoid");
const Game = require("../models/Game");
const { checkWinner, isDraw, createEmptyBoard } = require("../game/ticTacToe");

// Short, unambiguous room codes (no 0/O/1/I confusion)
const genRoomId = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 5);

// In-memory room state. Fine for a small/demo app; swap for Redis if you
// ever need multi-instance scaling.
const rooms = new Map();
// rooms.get(roomId) => {
//   board, turn: 'X' | 'O', players: [{id, name, symbol}], status, winnerLine
// }

function newRoom() {
  return {
    board: createEmptyBoard(),
    turn: "X",
    players: [],
    status: "waiting", // waiting | playing | finished
    winner: null,
    winnerLine: null,
  };
}

function publicState(room) {
  return {
    board: room.board,
    turn: room.turn,
    status: room.status,
    winner: room.winner,
    winnerLine: room.winnerLine,
    players: room.players.map((p) => ({ name: p.name, symbol: p.symbol })),
  };
}

async function persistFinishedGame(roomId, room) {
  try {
    const winnerPlayer = room.players.find((p) => p.symbol === room.winner);
    await Game.create({
      roomId,
      players: room.players.map((p) => ({ name: p.name, symbol: p.symbol })),
      board: room.board,
      winnerSymbol: room.winner === "DRAW" ? "DRAW" : room.winner,
      winnerName: winnerPlayer ? winnerPlayer.name : null,
      moveCount: room.board.filter(Boolean).length,
    });
  } catch (err) {
    console.error("[game] failed to save finished game:", err.message);
  }
}

function registerGameSocket(io) {
  io.on("connection", (socket) => {
    socket.data.roomId = null;

    socket.on("room:create", ({ name }, ack) => {
      const roomId = genRoomId();
      const room = newRoom();
      const symbol = "X";
      room.players.push({ id: socket.id, name: name?.trim() || "Player 1", symbol });
      rooms.set(roomId, room);

      socket.join(roomId);
      socket.data.roomId = roomId;
      ack?.({ ok: true, roomId, symbol, state: publicState(room) });
    });

    socket.on("room:join", ({ roomId, name }, ack) => {
      const room = rooms.get(roomId);
      if (!room) return ack?.({ ok: false, error: "Room not found." });
      if (room.players.length >= 2) return ack?.({ ok: false, error: "Room is full." });

      const symbol = "O";
      room.players.push({ id: socket.id, name: name?.trim() || "Player 2", symbol });
      room.status = "playing";

      socket.join(roomId);
      socket.data.roomId = roomId;

      io.to(roomId).emit("room:update", publicState(room));
      ack?.({ ok: true, roomId, symbol, state: publicState(room) });
    });

    socket.on("game:move", ({ roomId, index }) => {
      const room = rooms.get(roomId);
      if (!room || room.status !== "playing") return;

      const player = room.players.find((p) => p.id === socket.id);
      if (!player || player.symbol !== room.turn) return; // not your turn
      if (room.board[index] !== null) return; // cell taken

      room.board[index] = player.symbol;

      const { winner, line } = checkWinner(room.board);
      if (winner) {
        room.status = "finished";
        room.winner = winner;
        room.winnerLine = line;
        persistFinishedGame(roomId, room);
      } else if (isDraw(room.board)) {
        room.status = "finished";
        room.winner = "DRAW";
        persistFinishedGame(roomId, room);
      } else {
        room.turn = room.turn === "X" ? "O" : "X";
      }

      io.to(roomId).emit("room:update", publicState(room));
    });

    socket.on("game:rematch", ({ roomId }) => {
      const room = rooms.get(roomId);
      if (!room) return;
      room.board = createEmptyBoard();
      room.turn = "X";
      room.status = room.players.length === 2 ? "playing" : "waiting";
      room.winner = null;
      room.winnerLine = null;
      io.to(roomId).emit("room:update", publicState(room));
    });

    socket.on("disconnect", () => {
      const roomId = socket.data.roomId;
      const room = rooms.get(roomId);
      if (!room) return;

      room.players = room.players.filter((p) => p.id !== socket.id);
      if (room.players.length === 0) {
        rooms.delete(roomId);
      } else {
        room.status = "waiting";
        io.to(roomId).emit("room:opponent-left");
      }
    });
  });
}

module.exports = registerGameSocket;
