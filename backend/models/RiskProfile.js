const mongoose = require('mongoose');

const RiskProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  riskScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  riskCategory: {
    type: String,
    enum: ['Conservative', 'Moderate', 'Aggressive'],
    required: true
  },
  questionnaire: {
    lossComfort: { type: Number, min: 1, max: 5 },
    goalPriority: { type: String },
    marketReaction: { type: String },
    knowledgeLevel: { type: Number, min: 1, max: 5 }
  },
  openaiAnalysis: {
    personalityInterpretation: String,
    emotionalReactions: String,
    behavioralBiases: [String],
    recommendations: String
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

RiskProfileSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('RiskProfile', RiskProfileSchema);