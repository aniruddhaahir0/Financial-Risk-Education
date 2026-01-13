import React from 'react';
import { Heart, TrendingDown, AlertTriangle } from 'lucide-react';
import './RiskAnalysis.css';

const PersonalitySection = ({ riskProfile }) => {
  return (
    <div className="personality-section">
      <div className="analysis-card">
        <div className="card-icon blue">
          <Heart size={28} />
        </div>
        <h3 className="card-title">Risk Personality</h3>
        <div className="card-content">
          <div className="score-badge">
            <span className="badge-label">Risk Score</span>
            <span className="badge-value">{riskProfile.riskScore}/100</span>
            <span className="badge-category">{riskProfile.riskCategory}</span>
          </div>
          <p className="analysis-text">
            {riskProfile.openaiAnalysis?.personalityInterpretation}
          </p>
        </div>
      </div>

      <div className="analysis-card">
        <div className="card-icon green">
          <TrendingDown size={28} />
        </div>
        <h3 className="card-title">Emotional Reactions</h3>
        <div className="card-content">
          <p className="analysis-text">
            {riskProfile.openaiAnalysis?.emotionalReactions}
          </p>
        </div>
      </div>

      <div className="analysis-card">
        <div className="card-icon orange">
          <AlertTriangle size={28} />
        </div>
        <h3 className="card-title">Behavioral Biases</h3>
        <div className="card-content">
          {riskProfile.openaiAnalysis?.behavioralBiases?.length > 0 ? (
            <ul className="bias-list">
              {riskProfile.openaiAnalysis.behavioralBiases.map((bias, index) => (
                <li key={index} className="bias-item">
                  <span className="bias-bullet">•</span>
                  {bias}
                </li>
              ))}
            </ul>
          ) : (
            <p className="analysis-text">No significant behavioral biases identified.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersonalitySection;