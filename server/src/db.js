const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tic-tac-toe";
  try {
    await mongoose.connect(uri);
    console.log("[db] MongoDB connected");
  } catch (err) {
    console.error("[db] MongoDB connection failed:", err.message);
    // Retry after a short delay instead of crashing the whole server
    setTimeout(connectDB, 5000);
  }
}

module.exports = connectDB;
