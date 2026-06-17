const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  gameName: { type: String, required: true },
  notes: { type: String },
  platform: { type: String, required: true }, // 主題特殊需求 1
  expectedPrice: { type: Number, required: true }, // 主題特殊需求 2
  playStatus: { type: String, required: true }, // 主題特殊需求 3
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Game', gameSchema);