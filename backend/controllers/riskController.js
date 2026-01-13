const RiskProfile = require('../models/RiskProfile');
const HistoricalData = require('../models/HistoricalData');
const User = require('../models/User');
const riskCalculator = require('../services/riskCalculator');

// @desc    Create or update risk profile
// @route   POST /api/risk/profile
// @access  Private
exports.createRiskProfile = async (req, res, next) => {
  try {
    const { questionnaire } = req.body;
    const user = await User.findById(req.user.id);

    // Calculate risk score
    const riskScore = riskCalculator.calculateRiskScore(questionnaire, user);
    const riskCategory = riskCalculator.getRiskCategory(riskScore);

    // Temporary: Skip OpenAI analysis
    const openaiAnalysis = {
      personalityInterpretation: `With a risk score of ${riskScore}, you fall into the ${riskCategory} category.`,
      emotionalReactions: 'OpenAI analysis will be available once API is configured.',
      behavioralBiases: ['Analysis pending'],
      recommendations: 'Please configure OpenAI API for detailed analysis.'
    };

    // Create or update risk profile
    let riskProfile = await RiskProfile.findOne({ user: req.user.id });

    if (riskProfile) {
      riskProfile.riskScore = riskScore;
      riskProfile.riskCategory = riskCategory;
      riskProfile.questionnaire = questionnaire;
      riskProfile.openaiAnalysis = openaiAnalysis;
      await riskProfile.save();
    } else {
      riskProfile = await RiskProfile.create({
        user: req.user.id,
        riskScore,
        riskCategory,
        questionnaire,
        openaiAnalysis
      });
    }

    // Save to historical data
    await HistoricalData.create({
      user: req.user.id,
      dataType: 'risk_score',
      value: riskScore,
      metadata: { category: riskCategory }
    });

    res.status(200).json({
      success: true,
      data: riskProfile
    });
  } catch (error) {
    console.error('Create Risk Profile Error:', error);
    next(error);
  }
};

// @desc    Get user's risk profile
// @route   GET /api/risk/profile
// @access  Private
exports.getRiskProfile = async (req, res, next) => {
  try {
    const riskProfile = await RiskProfile.findOne({ user: req.user.id });

    if (!riskProfile) {
      return res.status(404).json({
        success: false,
        message: 'No risk profile found. Please complete the risk assessment.'
      });
    }

    res.status(200).json({
      success: true,
      data: riskProfile
    });
  } catch (error) {
    console.error('Get Risk Profile Error:', error);
    next(error);
  }
};

// @desc    Get risk history
// @route   GET /api/risk/history
// @access  Private
exports.getRiskHistory = async (req, res, next) => {
  try {
    const history = await HistoricalData.find({
      user: req.user.id,
      dataType: 'risk_score'
    }).sort({ timestamp: -1 }).limit(12);

    res.status(200).json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Get Risk History Error:', error);
    next(error);
  }
};

// @desc    Get risk mismatch analysis
// @route   GET /api/risk/mismatch
// @access  Private
exports.getRiskMismatch = async (req, res, next) => {
  try {
    const riskProfile = await RiskProfile.findOne({ user: req.user.id });
    const Portfolio = require('../models/Portfolio');
    const portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!riskProfile || !portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Risk profile or portfolio not found'
      });
    }

    const portfolioRisk = riskCalculator.calculatePortfolioRisk(portfolio.assets);
    
    // Temporary: Basic mismatch analysis
    const mismatchAnalysis = `Your personal risk tolerance is ${riskProfile.riskScore}, 
    while your portfolio risk level is ${portfolioRisk}. 
    OpenAI detailed analysis will be available once API is configured.`;

    res.status(200).json({
      success: true,
      data: {
        userRiskScore: riskProfile.riskScore,
        portfolioRiskScore: portfolioRisk,
        mismatch: Math.abs(riskProfile.riskScore - portfolioRisk),
        analysis: mismatchAnalysis
      }
    });
  } catch (error) {
    console.error('Get Risk Mismatch Error:', error);
    next(error);
  }
};