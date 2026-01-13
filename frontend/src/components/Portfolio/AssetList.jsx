import React from 'react';
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import './Portfolio.css';

const AssetList = ({ assets, onDelete }) => {
  const getAssetColor = (assetType) => {
    const colors = {
      'Stock': '#3b82f6',
      'Bond': '#10b981',
      'ETF': '#8b5cf6',
      'Mutual Fund': '#f59e0b',
      'Cash': '#6b7280',
      'Real Estate': '#ef4444',
      'Cryptocurrency': '#ec4899',
      'Other': '#14b8a6'
    };
    return colors[assetType] || '#6b7280';
  };

  const calculateReturn = (asset) => {
    if (asset.purchasePrice && asset.currentPrice) {
      const returnPercent = ((asset.currentPrice - asset.purchasePrice) / asset.purchasePrice) * 100;
      return returnPercent.toFixed(2);
    }
    return null;
  };

  return (
    <div className="asset-list-section">
      <h2 className="section-title">Your Assets</h2>
      
      <div className="asset-table-container">
        <table className="asset-table">
          <thead>
            <tr>
              <th>Asset Name</th>
              <th>Type</th>
              <th>Symbol</th>
              <th>Allocation</th>
              <th>Purchase Price</th>
              <th>Current Price</th>
              <th>Return</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {assets && assets.map((asset) => {
              const returnPercent = calculateReturn(asset);
              const isPositive = returnPercent && parseFloat(returnPercent) > 0;
              
              return (
                <tr key={asset._id} className="asset-row">
                  <td className="asset-name">
                    <div className="asset-name-cell">
                      <div 
                        className="asset-type-indicator"
                        style={{ backgroundColor: getAssetColor(asset.assetType) }}
                      ></div>
                      <span>{asset.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="asset-type-badge" style={{ 
                      backgroundColor: `${getAssetColor(asset.assetType)}20`,
                      color: getAssetColor(asset.assetType)
                    }}>
                      {asset.assetType}
                    </span>
                  </td>
                  <td>{asset.symbol || '-'}</td>
                  <td>
                    <div className="percentage-cell">
                      <span className="percentage-value">{asset.percentage}%</span>
                      <div className="percentage-bar">
                        <div 
                          className="percentage-fill"
                          style={{ 
                            width: `${asset.percentage}%`,
                            backgroundColor: getAssetColor(asset.assetType)
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td>${asset.purchasePrice?.toFixed(2) || '-'}</td>
                  <td>${asset.currentPrice?.toFixed(2) || '-'}</td>
                  <td>
                    {returnPercent ? (
                      <span className={`return-value ${isPositive ? 'positive' : 'negative'}`}>
                        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        {isPositive ? '+' : ''}{returnPercent}%
                      </span>
                    ) : '-'}
                  </td>
                  <td>{asset.quantity || '-'}</td>
                  <td>
                    <button 
                      onClick={() => onDelete(asset._id)}
                      className="delete-button"
                      title="Delete asset"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AssetList;