require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware (中介軟體)
app.use(cors());
app.use(express.json()); // 解析 JSON 格式的 req.body，避免出現 undefined

// 建立與 MongoDB 的連線
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB 連線成功'))
  .catch((err) => console.error('MongoDB 連線失敗:', err));

// 引入並註冊 API 路由
const gamesRouter = require('./routes/games');
app.use('/api/games', gamesRouter);

// 測試用基礎路由
app.get('/', (req, res) => {
  res.send('遊戲願望清單 API 伺服器運作中');
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`伺服器執行於 http://localhost:${PORT}`);
});