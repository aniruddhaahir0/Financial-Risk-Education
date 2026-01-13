import React from 'react';
import { Shield, PieChart, Activity, Clock } from 'lucide-react';
import './RiskAnalysis.css';

const PortfolioRisk = ({ portfolio, riskProfile }) => {
  return (
    <div className="portfolio-risk-section">
      <h2 className="section-title">Portfolio Risk Explanation</h2>
      
      <div className="risk-grid">
        <div className="risk-card">
          <div className="risk-card-header">
            <Shield size={24} />
            <h4>Concentration Risk</h4>
          </div>
          <p className="risk-description">
            {portfolio.openaiRiskAnalysis?.concentrationRisk || 
             'Your portfolio distribution affects how concentrated your risk exposure is.'}
          </p>
        </div>

        <div className="risk-card">
          <div className="risk-card-header">
            <PieChart size={24} />
            <h4>Diversification Level</h4>
          </div>
          <p className="risk-description">
            {portfolio.openaiRiskAnalysis?.diversificationLevel || 
             'Diversification helps spread risk across different asset types.'}
          </p>
        </div>

        <div className="risk-card">
          <div className="risk-card-header">
            <Activity size={24} />
            <h4>Volatility Exposure</h4>
          </div>
          <p className="risk-description">
            {portfolio.openaiRiskAnalysis?.volatilityExposure || 
             'Your asset allocation determines your exposure to market volatility.'}
          </p>
        </div>

        <div className="risk-card">
          <div className="risk-card-header">
            <Clock size={24} />
            <h4>Time Horizon Impact</h4>
          </div>
          <p className="risk-description">
            {portfolio.openaiRiskAnalysis?.timeHorizonImpact || 
             `With a ${portfolio.investmentHorizon}-year horizon, you have time to weather market fluctuations.`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PortfolioRisk;