import React from 'react';
import './Dashboard.css';

const RiskGauge = ({ score }) => {
  const rotation = (score / 100) * 180 - 90;
  const color = score < 40 ? '#10b981' : score < 70 ? '#f59e0b' : '#ef4444';

  return (
    <div className="risk-gauge-container">
      <svg viewBox="0 0 200 100" className="risk-gauge-svg">
        {/* Background arc */}
        <path
          d="M 20 80 A 80 80 0 0 1 180 80"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="20"
          strokeLinecap="round"
        />
        {/* Colored arc */}
        <path
          d="M 20 80 A 80 80 0 0 1 180 80"
          fill="none"
          stroke={color}
          strokeWidth="20"
          strokeDasharray={`${(score / 100) * 251.2} 251.2`}
          strokeLinecap="round"
          className="gauge-progress"
        />
        {/* Needle */}
        <line
          x1="100"
          y1="80"
          x2="100"
          y2="25"
          stroke="#1f2937"
          strokeWidth="3"
          strokeLinecap="round"
          transform={`rotate(${rotation} 100 80)`}
          className="gauge-needle"
        />
        {/* Center circle */}
        <circle cx="100" cy="80" r="8" fill="#1f2937" />
      </svg>
      <div className="gauge-score">{score}</div>
    </div>
  );
};

export default RiskGauge;