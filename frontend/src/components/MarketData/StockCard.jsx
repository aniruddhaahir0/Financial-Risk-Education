import React from 'react';
import { TrendingUp, TrendingDown, X } from 'lucide-react';
import './MarketData.css';

const StockCard = ({ stock, onRemove, delay }) => {
  const isPositive = stock.change > 0;
  
  return (
    <div 
      className="stock-card"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="stock-header">
        <h3 className="stock-symbol">{stock.symbol}</h3>
        <button 
          onClick={() => onRemove(stock.symbol)}
          className="remove-stock-button"
          title="Remove from watchlist"
        >
          <X size={18} />
        </button>
      </div>
      
      <div className="stock-price">
        ${stock.price.toFixed(2)}
      </div>
      
      <div className={`stock-change ${isPositive ? 'positive' : 'negative'}`}>
        {isPositive ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
        <span>
          {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
        </span>
      </div>
      
      <div className="stock-details">
        <div className="detail-item">
          <span className="detail-label">Change</span>
          <span className="detail-value">
            {isPositive ? '+' : ''}${stock.change.toFixed(2)}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Volume</span>
          <span className="detail-value">
            {(stock.volume / 1000000).toFixed(2)}M
          </span>
        </div>
      </div>
      
      {stock.lastUpdate && (
        <div className="stock-update">
          Last updated: {new Date(stock.lastUpdate).toLocaleDateString()}
        </div>
      )}
    </div>
  );
};

export default StockCard;