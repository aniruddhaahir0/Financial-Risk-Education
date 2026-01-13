import React, { useState } from 'react';
import { X } from 'lucide-react';
import { ASSET_TYPES } from '../../utils/constants';
import './Portfolio.css';

const AddAsset = ({ onAdd, onClose, existingAssets }) => {
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    assetType: 'Stock',
    percentage: 0,
    purchasePrice: '',
    currentPrice: '',
    quantity: ''
  });

  const totalExistingPercentage = existingAssets.reduce((sum, asset) => sum + asset.percentage, 0);
  const remainingPercentage = 100 - totalExistingPercentage;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'percentage' || name === 'purchasePrice' || name === 'currentPrice' || name === 'quantity'
        ? parseFloat(value) || 0
        : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.percentage > remainingPercentage) {
      alert(`You can only allocate up to ${remainingPercentage}% more to your portfolio.`);
      return;
    }

    if (formData.percentage <= 0) {
      alert('Percentage must be greater than 0');
      return;
    }

    onAdd(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content add-asset-modal">
        <div className="modal-header">
          <h2>Add New Asset</h2>
          <button onClick={onClose} className="close-button">
            <X size={24} />
          </button>
        </div>

        <div className="remaining-allocation">
          <span>Remaining Allocation:</span>
          <strong>{remainingPercentage}%</strong>
        </div>

        <form onSubmit={handleSubmit} className="add-asset-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Asset Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., Apple Inc."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Symbol (Optional)</label>
              <input
                type="text"
                name="symbol"
                value={formData.symbol}
                onChange={handleChange}
                className="form-input"
                placeholder="e.g., AAPL"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Asset Type *</label>
              <select
                name="assetType"
                value={formData.assetType}
                onChange={handleChange}
                className="form-select"
                required
              >
                {ASSET_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Percentage Allocation * (Max: {remainingPercentage}%)</label>
              <input
                type="number"
                name="percentage"
                value={formData.percentage}
                onChange={handleChange}
                className="form-input"
                placeholder="0"
                min="0.01"
                max={remainingPercentage}
                step="0.01"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Purchase Price (Optional)</label>
              <input
                type="number"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                className="form-input"
                placeholder="0.00"
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Current Price (Optional)</label>
              <input
                type="number"
                name="currentPrice"
                value={formData.currentPrice}
                onChange={handleChange}
                className="form-input"
                placeholder="0.00"
                step="0.01"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Quantity (Optional)</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="form-input"
              placeholder="0"
              step="0.01"
            />
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button">
              Add Asset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddAsset;