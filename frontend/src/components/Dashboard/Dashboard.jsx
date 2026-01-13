import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useApi } from '../../hooks/useApi';
import riskService from '../../services/riskService';
import portfolioService from '../../services/portfolioService';
import RiskGauge from './RiskGauge';
import StatsCard from './StatsCard';
import { Shield, Target, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import LoadingSpinner from '../Shared/LoadingSpinner';
import { CHART_COLORS } from '../../utils/constants';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const { data: riskProfile, loading: riskLoading } = useApi(
    riskService.getRiskProfile,
    null,
    []
  );
  
  const { data: portfolio, loading: portfolioLoading } = useApi(
    portfolioService.getPortfolio,
    null,
    []
  );
  
  const { data: riskHistory } = useApi(
    riskService.getRiskHistory,
    null,
    []
  );

  useEffect(() => {
    if (riskProfile?.riskScore) {
      const interval = setInterval(() => {
        setAnimatedScore(prev => {
          if (prev < riskProfile.riskScore) {
            return Math.min(prev + 1, riskProfile.riskScore);
          }
          return prev;
        });
      }, 20);
      
      return () => clearInterval(interval);
    }
  }, [riskProfile]);

  if (riskLoading || portfolioLoading) {
    return <LoadingSpinner fullScreen />;
  }

  const portfolioChartData = portfolio?.assets?.map(asset => ({
    name: asset.assetType,
    value: asset.percentage,
    color: CHART_COLORS[asset.assetType.toLowerCase()] || CHART_COLORS.primary
  })) || [];

  const historyChartData = riskHistory?.slice(0, 6).reverse().map((item, index) => ({
    month: new Date(item.timestamp).toLocaleDateString('en-US', { month: 'short' }),
    score: item.value
  })) || [];

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Welcome back, {user?.name}!</h1>
        <p className="dashboard-subtitle">Here's your financial risk overview</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatsCard
          icon={Shield}
          title="Risk Category"
          value={riskProfile?.riskCategory || 'Not Assessed'}
          color="blue"
          delay={0}
        />
        <StatsCard
          icon={Target}
          title="Experience Level"
          value={user?.experienceLevel || 'Beginner'}
          color="green"
          delay={100}
        />
        <StatsCard
          icon={Clock}
          title="Investment Horizon"
          value={portfolio?.investmentHorizon ? `${portfolio.investmentHorizon} Years` : 'Not Set'}
          color="purple"
          delay={200}
        />
        <StatsCard
          icon={TrendingUp}
          title="Portfolio Assets"
          value={portfolio?.assets?.length || 0}
          color="orange"
          delay={300}
        />
      </div>

      {/* Risk Score Section */}
      {riskProfile && (
        <div className="dashboard-section">
          <div className="section-card risk-score-card">
            <h2 className="section-title">Your Risk Score</h2>
            <RiskGauge score={animatedScore} />
            <div className="risk-labels">
              <span className="risk-label">Conservative</span>
              <span className="risk-label">Moderate</span>
              <span className="risk-label">Aggressive</span>
            </div>
            <div className="risk-interpretation">
              <p>{riskProfile.openaiAnalysis?.personalityInterpretation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="charts-grid">
        {/* Portfolio Allocation */}
        {portfolio && portfolio.assets && portfolio.assets.length > 0 && (
          <div className="section-card">
            <h2 className="section-title">Portfolio Allocation</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={portfolioChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {portfolioChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Risk Evolution */}
        {historyChartData.length > 0 && (
          <div className="section-card">
            <h2 className="section-title">Risk Score Evolution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={historyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke={CHART_COLORS.primary}
                  strokeWidth={3}
                  dot={{ fill: CHART_COLORS.primary, r: 5 }}
                  animationBegin={0}
                  animationDuration={800}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Call to Action */}
      {!riskProfile && (
        <div className="cta-card">
          <AlertCircle size={40} />
          <h3>Complete Your Risk Assessment</h3>
          <p>Get personalized insights about your risk tolerance and investment personality.</p>
          <button className="cta-button" onClick={() => window.location.href = '/risk-analysis'}>
            Start Assessment
          </button>
        </div>
      )}

      {!portfolio && (
        <div className="cta-card">
          <AlertCircle size={40} />
          <h3>Create Your Portfolio</h3>
          <p>Add your investments to get comprehensive risk analysis and insights.</p>
          <button className="cta-button" onClick={() => window.location.href = '/portfolio'}>
            Create Portfolio
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <div className="disclaimer-card">
        <AlertCircle size={20} />
        <p>
          <strong>Disclaimer:</strong> This analysis is for educational risk awareness only. 
          It is not financial or investment advice. Always consult with qualified financial 
          professionals before making investment decisions.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;