const BASE_URL = 'http://localhost:3000/api/games';

// 取得所有遊戲列表 (GET)
export const getGames = async () => {
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error('無法取得資料');
  return response.json();
};

// 新增一筆遊戲 (POST)
export const createGame = async (gameData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      // 專題報告範例中的重點：設定 Content-Type 讓後端能正確解析
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(gameData),
  });
  
  if (!response.ok) throw new Error('新增資料失敗');
  return response.json();
};

// 刪除指定遊戲 (DELETE)
export const deleteGame = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('刪除資料失敗');
  return response.json();
};