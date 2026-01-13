import React from 'react';
import './Dashboard.css';

const StatsCard = ({ icon: Icon, title, value, color, delay }) => {
  const colorClasses = {
    blue: 'stats-card-blue',
    green: 'stats-card-green',
    purple: 'stats-card-purple',
    orange: 'stats-card-orange'
  };

  return (
    <div 
      className={`stats-card ${colorClasses[color]}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="stats-icon">
        <Icon size={28} />
      </div>
      <div className="stats-content">
        <h3 className="stats-title">{title}</h3>
        <p className="stats-value">{value}</p>
      </div>
    </div>
  );
};

export default StatsCard;