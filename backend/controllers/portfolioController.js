const Portfolio = require('../models/Portfolio');
const RiskProfile = require('../models/RiskProfile');
const riskCalculator = require('../services/riskCalculator');

// @desc    Create or update portfolio
// @route   POST /api/portfolio
// @access  Private
exports.createPortfolio = async (req, res, next) => {
  try {
    const { assets, investmentHorizon } = req.body;

    // Validate percentages sum to 100
    const totalPercentage = assets.reduce((sum, asset) => sum + asset.percentage, 0);
    if (Math.abs(totalPercentage - 100) > 0.01) {
      return res.status(400).json({
        success: false,
        message: 'Asset percentages must sum to 100%'
      });
    }

    const riskProfile = await RiskProfile.findOne({ user: req.user.id });
    const userRiskScore = riskProfile ? riskProfile.riskScore : 50;

    // Calculate portfolio metrics
    const portfolioRiskScore = riskCalculator.calculatePortfolioRisk(assets);
    const diversificationScore = riskCalculator.calculateDiversification(assets);

    // Temporary: Skip OpenAI analysis for now
    const openaiRiskAnalysis = {
      concentrationRisk: 'Analysis temporarily unavailable',
      diversificationLevel: 'Analysis temporarily unavailable',
      volatilityExposure: 'Analysis temporarily unavailable',
      timeHorizonImpact: `With a ${investmentHorizon}-year horizon, you have time to weather market fluctuations.`
    };

    // Create or update portfolio
    let portfolio = await Portfolio.findOne({ user: req.user.id });

    if (portfolio) {
      portfolio.assets = assets;
      portfolio.investmentHorizon = investmentHorizon;
      portfolio.portfolioRiskScore = portfolioRiskScore;
      portfolio.diversificationScore = diversificationScore;
      portfolio.openaiRiskAnalysis = openaiRiskAnalysis;
      await portfolio.save();
    } else {
      portfolio = await Portfolio.create({
        user: req.user.id,
        assets,
        investmentHorizon,
        portfolioRiskScore,
        diversificationScore,
        openaiRiskAnalysis
      });
    }

    res.status(200).json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    console.error('Create Portfolio Error:', error);
    next(error);
  }
};

// @desc    Get user's portfolio
// @route   GET /api/portfolio
// @access  Private
exports.getPortfolio = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'No portfolio found'
      });
    }

    res.status(200).json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    console.error('Get Portfolio Error:', error);
    next(error);
  }
};

// @desc    Get portfolio risk metrics
// @route   GET /api/portfolio/metrics
// @access  Private
exports.getPortfolioMetrics = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });
    const riskProfile = await RiskProfile.findOne({ user: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'No portfolio found'
      });
    }

    const userRiskScore = riskProfile ? riskProfile.riskScore : 50;
    const metrics = riskCalculator.calculateRiskMetrics(portfolio, userRiskScore);

    res.status(200).json({
      success: true,
      data: metrics
    });
  } catch (error) {
    console.error('Get Portfolio Metrics Error:', error);
    next(error);
  }
};

// @desc    Get stress scenario analysis
// @route   GET /api/portfolio/stress-scenario
// @access  Private
exports.getStressScenario = async (req, res, next) => {
  try {
    const { scenarioType } = req.query;
    const portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'No portfolio found'
      });
    }

    // Temporary: Basic scenario without OpenAI
    const scenario = `Analyzing how your portfolio might behave during a ${scenarioType || 'market_crash'}. 
    Your portfolio consists of ${portfolio.assets.length} assets with a ${portfolio.investmentHorizon}-year horizon.
    OpenAI analysis will be available once API is configured.`;

    res.status(200).json({
      success: true,
      data: {
        scenarioType: scenarioType || 'market_crash',
        analysis: scenario
      }
    });
  } catch (error) {
    console.error('Get Stress Scenario Error:', error);
    next(error);
  }
};

// @desc    Add asset to portfolio
// @route   POST /api/portfolio/asset
// @access  Private
exports.addAsset = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Please create a portfolio first'
      });
    }

    portfolio.assets.push(req.body);
    await portfolio.save();

    res.status(200).json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    console.error('Add Asset Error:', error);
    next(error);
  }
};

// @desc    Delete asset from portfolio
// @route   DELETE /api/portfolio/asset/:assetId
// @access  Private
exports.deleteAsset = async (req, res, next) => {
  try {
    const portfolio = await Portfolio.findOne({ user: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    portfolio.assets = portfolio.assets.filter(
      asset => asset._id.toString() !== req.params.assetId
    );
    await portfolio.save();

    res.status(200).json({
      success: true,
      data: portfolio
    });
  } catch (error) {
    console.error('Delete Asset Error:', error);
    next(error);
  }
};