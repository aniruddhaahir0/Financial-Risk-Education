import React, { useState, useEffect } from 'react';
import { useApi } from '../../hooks/useApi';
import marketService from '../../services/marketService';
import portfolioService from '../../services/portfolioService';
import StockCard from './StockCard';
import StressScenario from './StressScenario';
import { Activity, TrendingUp, AlertCircle, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Shared/LoadingSpinner';
import './MarketData.css';

const MarketData = () => {
  const [stockSymbols, setStockSymbols] = useState(['AAPL', 'GOOGL', 'MSFT']);
  const [stockPrices, setStockPrices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newSymbol, setNewSymbol] = useState('');
  const [scenarioType, setScenarioType] = useState('market_crash');

  const { data: portfolio } = useApi(
    portfolioService.getPortfolio,
    null,
    []
  );

  const { data: volatility, refetch: refetchVolatility } = useApi(
    marketService.getMarketVolatility,
    null,
    []
  );

  const { data: stressScenario, loading: scenarioLoading, refetch: refetchScenario } = useApi(
    () => portfolioService.getStressScenario(scenarioType),
    null,
    [scenarioType]
  );

  useEffect(() => {
    fetchStockPrices();
    // Auto-refresh every 5 minutes
    const interval = setInterval(() => {
      fetchStockPrices();
      refetchVolatility();
    }, 300000);
    
    return () => clearInterval(interval);
  }, [stockSymbols]);

  const fetchStockPrices = async () => {
    setLoading(true);
    try {
      const response = await marketService.getStockPrices(stockSymbols);
      setStockPrices(response.data || []);
    } catch (error) {
      console.error('Error fetching stock prices:', error);
      toast.error('Failed to fetch market data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddSymbol = (e) => {
    e.preventDefault();
    const symbol = newSymbol.toUpperCase().trim();
    
    if (!symbol) {
      toast.error('Please enter a stock symbol');
      return;
    }
    
    if (stockSymbols.includes(symbol)) {
      toast.error('Symbol already added');
      return;
    }
    
    setStockSymbols([...stockSymbols, symbol]);
    setNewSymbol('');
    toast.success(`${symbol} added to watchlist`);
  };

  const handleRemoveSymbol = (symbol) => {
    setStockSymbols(stockSymbols.filter(s => s !== symbol));
    setStockPrices(stockPrices.filter(p => p.symbol !== symbol));
    toast.info(`${symbol} removed from watchlist`);
  };

  const handleRefresh = () => {
    fetchStockPrices();
    refetchVolatility();
    toast.info('Market data refreshed');
  };

  return (
    <div className="market-data-container fade-in">
      <div className="page-header">
        <div className="header-content">
          <Activity size={40} className="header-icon" />
          <div>
            <h1 className="page-title">Market Data</h1>
            <p className="page-subtitle">Live market information for educational context</p>
          </div>
        </div>
        <button onClick={handleRefresh} className="refresh-button">
          <RefreshCw size={20} />
          Refresh Data
        </button>
      </div>

      {/* Data Source Banner */}
      <div className="data-source-banner">
        <Activity size={24} />
        <div>
          <h3>Live Market Data</h3>
          <p>Data sourced from free stock market API • For educational context only</p>
        </div>
      </div>

      {/* Market Volatility */}
      {volatility && (
        <div className="volatility-card">
          <div className="volatility-header">
            <TrendingUp size={28} />
            <div>
              <h3>Market Volatility</h3>
              <p>Current market volatility indicator</p>
            </div>
          </div>
          <div className="volatility-content">
            <div className="volatility-badge" data-level={volatility.level.toLowerCase()}>
              {volatility.level}
            </div>
            <p className="volatility-description">{volatility.description}</p>
          </div>
        </div>
      )}

      {/* Add Symbol Form */}
      <div className="add-symbol-section">
        <form onSubmit={handleAddSymbol} className="add-symbol-form">
          <input
            type="text"
            value={newSymbol}
            onChange={(e) => setNewSymbol(e.target.value)}
            placeholder="Enter stock symbol (e.g., TSLA)"
            className="symbol-input"
          />
          <button type="submit" className="add-symbol-button">
            Add to Watchlist
          </button>
        </form>
      </div>

      {/* Stock Cards */}
      {loading ? (
        <div className="loading-container">
          <LoadingSpinner />
          <p>Fetching market data...</p>
        </div>
      ) : (
        <div className="stocks-grid">
          {stockPrices.map((stock, index) => (
            <StockCard
              key={stock.symbol}
              stock={stock}
              onRemove={handleRemoveSymbol}
              delay={index * 100}
            />
          ))}
        </div>
      )}

      {/* Educational Context */}
      <div className="educational-section">
        <div className="educational-card">
          <AlertCircle size={32} />
          <div className="educational-content">
            <h3>Understanding Price Movements</h3>
            <p>
              The price changes shown above reflect <strong>short-term market sentiment and volatility</strong>, 
              not investment advice. Daily fluctuations are normal and do not indicate long-term trends.
            </p>
            <div className="educational-highlight">
              <strong>Important:</strong> These movements should be viewed as educational context for 
              understanding market volatility, not as signals to buy or sell. Your investment decisions 
              should be based on your long-term goals, risk tolerance, and comprehensive financial planning.
            </div>
          </div>
        </div>
      </div>

      {/* Stress Scenario Analysis */}
      {portfolio && (
        <div className="stress-scenario-section">
          <div className="scenario-header">
            <h2 className="section-title">Stress Scenario Analysis</h2>
            <select
              value={scenarioType}
              onChange={(e) => setScenarioType(e.target.value)}
              className="scenario-select"
            >
              <option value="market_crash">Market Crash (15% decline)</option>
              <option value="volatility_spike">Volatility Spike</option>
              <option value="sector_crisis">Sector Crisis</option>
            </select>
          </div>
          
          {scenarioLoading ? (
            <LoadingSpinner />
          ) : (
            <StressScenario 
              scenario={stressScenario}
              portfolio={portfolio}
              scenarioType={scenarioType}
            />
          )}
        </div>
      )}

      {/* Disclaimer */}
      <div className="disclaimer-footer">
        <AlertCircle size={20} />
        <p>
          <strong>Disclaimer:</strong> Market data is provided for educational purposes only. 
          This is not financial or investment advice. Price movements do not constitute buy or sell recommendations.
        </p>
      </div>
    </div>
  );
};

export default MarketData;