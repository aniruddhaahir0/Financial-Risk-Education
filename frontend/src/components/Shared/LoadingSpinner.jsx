import React from 'react';
import './Shared.css';

const LoadingSpinner = ({ fullScreen = false, size = 'medium' }) => {
  const sizeClasses = {
    small: 'spinner-small',
    medium: 'spinner-medium',
    large: 'spinner-large'
  };

  if (fullScreen) {
    return (
      <div className="loading-spinner-fullscreen">
        <div className={`spinner ${sizeClasses[size]}`}></div>
        <p className="loading-text">Loading...</p>
      </div>
    );
  }

  return (
    <div className="loading-spinner-container">
      <div className={`spinner ${sizeClasses[size]}`}></div>
    </div>
  );
};

export default LoadingSpinner;