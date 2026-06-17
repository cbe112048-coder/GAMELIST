import { useState, useEffect } from 'react';
import { getGames, deleteGame } from '../services/api';

export default function GameList({ refreshTrigger }) {
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 當 refreshTrigger 改變時，重新取得資料
  useEffect(() => {
    fetchGames();
  }, [refreshTrigger]);

  const fetchGames = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getGames();
      setGames(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('確定要刪除這筆資料嗎？')) return;
    try {
      await deleteGame(id);
      fetchGames(); // 刪除成功後重新載入列表
    } catch (err) {
      alert(`刪除失敗：${err.message}`);
    }
  };

  // 狀態處理 1：Loading 載入中
  if (isLoading) return <div className="status-box">載入中...請稍候</div>;

  // 狀態處理 2：Error 錯誤提示
  if (error) return <div className="status-box error">發生錯誤：{error}</div>;

  // 狀態處理 3：Empty State 無資料時的畫面
  if (games.length === 0) return <div className="status-box empty">目前清單為空，請從上方新增遊戲紀錄！</div>;

  return (
    <div className="game-list">
      <h2>願望清單與評價列表</h2>
      <div className="list-container">
        {games.map(game => (
          <div key={game._id} className="game-card">
            <h3>{game.gameName}</h3>
            <p><strong>平台：</strong>{game.platform}</p>
            <p><strong>預期價格：</strong>${game.expectedPrice}</p>
            <p><strong>狀態：</strong>{game.playStatus}</p>
            {game.notes && <p><strong>備註：</strong>{game.notes}</p>}
            <button className="delete-btn" onClick={() => handleDelete(game._id)}>
              刪除
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}