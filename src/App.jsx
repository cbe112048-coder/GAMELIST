import { useState } from 'react';
import AddGameForm from './components/AddGameForm';
import GameList from './components/GameList';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // 當新增成功時，更新 trigger 以通知 GameList 重新 fetch 資料
  const handleAddSuccess = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <header>
        <h1>🎮 遊戲願望清單與評價庫</h1>
      </header>
      
      <main className="main-content">
        <section className="form-section">
          <AddGameForm onAddSuccess={handleAddSuccess} />
        </section>
        
        <section className="list-section">
          <GameList refreshTrigger={refreshTrigger} />
        </section>
      </main>
    </div>
  );
}

export default App;