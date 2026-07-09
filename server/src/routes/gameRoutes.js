const express = require("express");
const Game = require("../models/Game");

const router = express.Router();

// GET /api/games -> last 20 finished games (simple match history / proof of persistence)
router.get("/", async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 }).limit(20);
    res.json({ ok: true, games });
  } catch (err) {
    res.status(500).json({ ok: false, error: "Failed to fetch game history." });
  }
});

module.exports = router;
