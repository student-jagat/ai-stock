import React, { useState } from 'react';
import StockChart from './components/StockChart';
import PredictionUI from './components/PredictionUI';
import { Search, TrendingUp } from 'lucide-react';
import './App.css';

function App() {
  const [symbol, setSymbol] = useState('AAPL');
  const [searchInput, setSearchInput] = useState('AAPL');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSymbol(searchInput.trim().toUpperCase());
    }
  };

  return (
    <div className="app-container">
      <header className="glass header">
        <div className="logo">
          <TrendingUp size={28} color="var(--primary-color)" />
          <h1>AI Stock Predictor</h1>
        </div>
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            className="input-glass"
            placeholder="Search symbol (e.g., AAPL)"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={18} />
          </button>
        </form>
      </header>

      <main className="main-content">
        <div className="dashboard-grid">
          <div className="chart-section">
            <StockChart symbol={symbol} />
          </div>
          <div className="prediction-section">
            <PredictionUI symbol={symbol} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
