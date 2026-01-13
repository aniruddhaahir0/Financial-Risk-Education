const mongoose = require('mongoose');

const HistoricalDataSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dataType: {
    type: String,
    enum: ['risk_score', 'portfolio_value', 'market_data'],
    required: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
});


HistoricalDataSchema.index({ user: 1, dataType: 1, timestamp: -1 });

module.exports = mongoose.model('HistoricalData', HistoricalDataSchema);