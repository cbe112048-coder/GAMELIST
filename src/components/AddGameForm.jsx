import { useState } from 'react';
import { createGame } from '../services/api';

export default function AddGameForm({ onAddSuccess }) {
  const [formData, setFormData] = useState({
    gameName: '',
    platform: 'PC',
    expectedPrice: '',
    playStatus: '未發售',
    notes: ''
  });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // 基本表單驗證 (防止空值或無效價格)
    if (!formData.gameName.trim()) {
      setError('「遊戲名稱」為必填欄位');
      return;
    }
    if (formData.expectedPrice === '' || Number(formData.expectedPrice) < 0) {
      setError('請輸入有效的「預期價格」');
      return;
    }

    try {
      // 確保價格以數字型態送出
      const dataToSubmit = {
        ...formData,
        expectedPrice: Number(formData.expectedPrice)
      };
      
      await createGame(dataToSubmit);
      
      // 新增成功後清空表單
      setFormData({
        gameName: '',
        platform: 'PC',
        expectedPrice: '',
        playStatus: '未發售',
        notes: ''
      });
      
      // 呼叫父元件傳遞的函式，通知列表重新抓取資料
      if (onAddSuccess) {
        onAddSuccess();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-form">
      <h2>新增遊戲紀錄</h2>
      {error && <div className="error-message">{error}</div>}
      
      <div className="form-group">
        <label>遊戲名稱：</label>
        <input type="text" name="gameName" value={formData.gameName} onChange={handleChange} placeholder="輸入遊戲名稱" />
      </div>
      
      <div className="form-group">
        <label>遊玩平台：</label>
        <select name="platform" value={formData.platform} onChange={handleChange}>
          <option value="PC">PC</option>
          <option value="PS5">PS5</option>
          <option value="Switch">Switch</option>
          <option value="Mobile">手機 (Mobile)</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>預期價格：</label>
        <input type="number" name="expectedPrice" value={formData.expectedPrice} onChange={handleChange} placeholder="輸入價格" />
      </div>
      
      <div className="form-group">
        <label>遊玩狀態：</label>
        <select name="playStatus" value={formData.playStatus} onChange={handleChange}>
          <option value="未發售">未發售</option>
          <option value="等特價">等特價</option>
          <option value="已購入">已購入</option>
          <option value="已通關">已通關</option>
        </select>
      </div>
      
      <div className="form-group">
        <label>備註：</label>
        <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder="輸入個人心得或備註"></textarea>
      </div>
      
      <button type="submit" className="submit-btn">新增至清單</button>
    </form>
  );
}