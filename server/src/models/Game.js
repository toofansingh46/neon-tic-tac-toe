const mongoose = require("mongoose");

const PlayerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 20 },
    symbol: { type: String, enum: ["X", "O"], required: true },
  },
  { _id: false }
);

const GameSchema = new mongoose.Schema(
  {
    roomId: { type: String, required: true, index: true },
    players: { type: [PlayerSchema], default: [] },
    board: { type: [String], default: Array(9).fill(null) },
    winnerSymbol: { type: String, enum: ["X", "O", "DRAW", null], default: null },
    winnerName: { type: String, default: null },
    moveCount: { type: Number, default: 0 },
    finishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Game", GameSchema);
