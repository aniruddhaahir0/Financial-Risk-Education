const mongoose = require('mongoose');

const AssetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  symbol: {
    type: String,
    uppercase: true
  },
  assetType: {
    type: String,
    enum: ['Stock', 'Bond', 'ETF', 'Mutual Fund', 'Cash', 'Real Estate', 'Cryptocurrency', 'Other'],
    required: true
  },
  percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  purchasePrice: Number,
  currentPrice: Number,
  quantity: Number
});

const PortfolioSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assets: [AssetSchema],
  investmentHorizon: {
    type: Number,
    required: true,
    min: 1
  },
  totalValue: {
    type: Number,
    default: 0
  },
  portfolioRiskScore: {
    type: Number,
    min: 0,
    max: 100
  },
  diversificationScore: {
    type: Number,
    min: 0,
    max: 100
  },
  openaiRiskAnalysis: {
    concentrationRisk: String,
    diversificationLevel: String,
    volatilityExposure: String,
    timeHorizonImpact: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

PortfolioSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  
  const totalPercentage = this.assets.reduce((sum, asset) => sum + asset.percentage, 0);
  if (Math.abs(totalPercentage - 100) > 0.01 && this.assets.length > 0) {
    return next(new Error('Asset percentages must sum to 100%'));
  }
  
  next();
});

module.exports = mongoose.model('Portfolio', PortfolioSchema);