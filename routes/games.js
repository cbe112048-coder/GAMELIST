const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// 取得所有遊戲資料 (GET)
router.get('/', async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 新增一筆遊戲資料 (POST)
router.post('/', async (req, res) => {
  const game = new Game({
    gameName: req.body.gameName,
    notes: req.body.notes,
    platform: req.body.platform,
    expectedPrice: req.body.expectedPrice,
    playStatus: req.body.playStatus
  });

  try {
    const newGame = await game.save();
    res.status(201).json(newGame);
  } catch (error) {
    // 處理 400 Bad Request
    res.status(400).json({ message: error.message });
  }
});

// 刪除指定遊戲資料 (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);
    if (!game) {
      return res.status(404).json({ message: '找不到該筆資料' });
    }
    res.json({ message: '資料已成功刪除' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;