class RiskCalculator {
  
  // Calculate risk score from questionnaire
  calculateRiskScore(questionnaire, userProfile) {
    let score = 0;
    
    // Loss comfort (20 points)
    score += (questionnaire.lossComfort / 5) * 20;
    
    // Goal priority (15 points)
    const goalScores = {
      'preservation': 5,
      'income': 8,
      'balanced': 12,
      'growth': 15
    };
    score += goalScores[questionnaire.goalPriority] || 10;
    
    // Market reaction (25 points)
    const reactionScores = {
      'sell_all': 0,
      'sell_some': 8,
      'hold_steady': 15,
      'buy_more': 25
    };
    score += reactionScores[questionnaire.marketReaction] || 15;
    
    // Knowledge level (20 points)
    score += (questionnaire.knowledgeLevel / 5) * 20;
    
    // Age adjustment (10 points)
    const ageScores = {
      '18-25': 10,
      '26-35': 8,
      '36-45': 6,
      '46-55': 4,
      '56-65': 2,
      '65+': 0
    };
    score += ageScores[userProfile.age] || 5;
    
    // Income stability (10 points)
    const stabilityScores = {
      'Very Stable': 10,
      'Stable': 7,
      'Moderate': 4,
      'Unstable': 0
    };
    score += stabilityScores[userProfile.incomeStability] || 5;
    
    return Math.min(Math.round(score), 100);
  }

  // Determine risk category from score
  getRiskCategory(score) {
    if (score < 40) return 'Conservative';
    if (score < 70) return 'Moderate';
    return 'Aggressive';
  }

  // Calculate portfolio risk score
  calculatePortfolioRisk(assets) {
    const riskWeights = {
      'Stock': 0.9,
      'ETF': 0.75,
      'Mutual Fund': 0.7,
      'Cryptocurrency': 1.0,
      'Bond': 0.3,
      'Cash': 0.0,
      'Real Estate': 0.5,
      'Other': 0.5
    };

    let portfolioRisk = 0;
    
    assets.forEach(asset => {
      const assetRisk = riskWeights[asset.assetType] || 0.5;
      portfolioRisk += (asset.percentage / 100) * assetRisk * 100;
    });

    return Math.round(portfolioRisk);
  }

  // Calculate diversification score
  calculateDiversification(assets) {
    if (assets.length === 0) return 0;
    
    // Shannon's Diversity Index adapted for portfolios
    let diversity = 0;
    const n = assets.length;
    
    assets.forEach(asset => {
      const proportion = asset.percentage / 100;
      if (proportion > 0) {
        diversity -= proportion * Math.log(proportion);
      }
    });
    
    // Normalize to 0-100 scale
    const maxDiversity = Math.log(n);
    const diversificationScore = maxDiversity > 0 
      ? (diversity / maxDiversity) * 100 
      : 0;
    
    return Math.round(diversificationScore);
  }

  // Check for concentration risk
  checkConcentrationRisk(assets) {
    const warnings = [];
    
    assets.forEach(asset => {
      if (asset.percentage > 30) {
        warnings.push({
          asset: asset.name,
          percentage: asset.percentage,
          message: `High concentration in ${asset.name} (${asset.percentage}%). Consider diversification.`
        });
      }
    });

    // Check asset type concentration
    const typeConcentration = {};
    assets.forEach(asset => {
      typeConcentration[asset.assetType] = 
        (typeConcentration[asset.assetType] || 0) + asset.percentage;
    });

    Object.entries(typeConcentration).forEach(([type, percentage]) => {
      if (percentage > 60) {
        warnings.push({
          assetType: type,
          percentage: percentage,
          message: `High concentration in ${type} (${percentage.toFixed(1)}%). Diversify across asset classes.`
        });
      }
    });

    return warnings;
  }

  // Calculate risk-adjusted metrics
  calculateRiskMetrics(portfolio, userRiskScore) {
    const portfolioRisk = this.calculatePortfolioRisk(portfolio.assets);
    const diversification = this.calculateDiversification(portfolio.assets);
    const concentrationWarnings = this.checkConcentrationRisk(portfolio.assets);
    
    const riskMismatch = Math.abs(portfolioRisk - userRiskScore);
    const alignmentScore = Math.max(0, 100 - riskMismatch);

    return {
      portfolioRiskScore: portfolioRisk,
      diversificationScore: diversification,
      riskAlignmentScore: alignmentScore,
      concentrationWarnings: concentrationWarnings,
      riskMismatch: {
        exists: riskMismatch > 15,
        magnitude: riskMismatch,
        direction: portfolioRisk > userRiskScore ? 'higher' : 'lower'
      }
    };
  }
}

module.exports = new RiskCalculator();