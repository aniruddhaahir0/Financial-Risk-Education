import React from 'react';
import { AlertTriangle, Shield, TrendingDown, Clock } from 'lucide-react';
import './MarketData.css';

const StressScenario = ({ scenario, portfolio, scenarioType }) => {
  const getScenarioTitle = (type) => {
    const titles = {
      market_crash: 'Market Crash Scenario',
      volatility_spike: 'Volatility Spike Scenario',
      sector_crisis: 'Sector Crisis Scenario'
    };
    return titles[type] || 'Stress Scenario';
  };

  const getScenarioDescription = (type) => {
    const descriptions = {
      market_crash: 'Analyzing how your portfolio might behave during a sudden 15% market decline over 2 weeks',
      volatility_spike: 'Analyzing how your portfolio might behave during increased market volatility with daily swings of 3-5%',
      sector_crisis: 'Analyzing how your portfolio might behave during a crisis in a major economic sector'
    };
    return descriptions[type] || 'Analyzing potential portfolio behavior';
  };

  return (
    <div className="stress-scenario-card">
      <div className="scenario-title-section">
        <AlertTriangle size={32} />
        <div>
          <h3>{getScenarioTitle(scenarioType)}</h3>
          <p>{getScenarioDescription(scenarioType)}</p>
        </div>
      </div>

      <div className="scenario-analysis">
        {scenario?.analysis && (
          <div className="analysis-text">
            {scenario.analysis.split('\n').map((paragraph, index) => (
              paragraph.trim() && <p key={index}>{paragraph}</p>
            ))}
          </div>
        )}
      </div>

      <div className="scenario-insights">
        <div className="insight-card">
          <Shield size={24} />
          <div>
            <h4>Portfolio Composition</h4>
            <ul>
              {portfolio.assets.map((asset, index) => (
                <li key={index}>
                  {asset.assetType}: {asset.percentage}%
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="insight-card">
          <TrendingDown size={24} />
          <div>
            <h4>Expected Impact</h4>
            <p>
              Higher-risk assets (stocks, crypto) typically see larger short-term declines, 
              while bonds and cash provide stability during market stress.
            </p>
          </div>
        </div>

        <div className="insight-card">
          <Clock size={24} />
          <div>
            <h4>Time Perspective</h4>
            <p>
              With your {portfolio.investmentHorizon}-year investment horizon, you have time 
              for potential recovery. However, past recovery patterns don't guarantee future results.
            </p>
          </div>
        </div>
      </div>

      <div className="emotional-preparedness">
        <h4>Emotional Preparedness</h4>
        <p>
          It's natural to feel concerned during market volatility. Remember that market recoveries 
          vary in timing and magnitude. Focus on your long-term goals and avoid making impulsive 
          decisions based on short-term market movements.
        </p>
      </div>
    </div>
  );
};

export default StressScenario;