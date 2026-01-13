import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import portfolioService from '../../services/portfolioService';
import AddAsset from './AddAsset';
import AssetList from './AssetList';
import { Briefcase, Plus, PieChart as PieChartIcon, TrendingUp, AlertCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Shared/LoadingSpinner';
import { CHART_COLORS } from '../../utils/constants';
import './Portfolio.css';

const Portfolio = () => {
  const [showAddAsset, setShowAddAsset] = useState(false);
  const [investmentHorizon, setInvestmentHorizon] = useState(10);
  const [editMode, setEditMode] = useState(false);

  const { data: portfolio, loading, refetch } = useApi(
    portfolioService.getPortfolio,
    null,
    []
  );

  const { data: metrics, refetch: refetchMetrics } = useApi(
    portfolioService.getPortfolioMetrics,
    null,
    []
  );

  const handleAddAsset = async (assetData) => {
    try {
      if (portfolio) {
        await portfolioService.addAsset(assetData);
      } else {
        await portfolioService.createPortfolio({
          assets: [assetData],
          investmentHorizon: investmentHorizon
        });
      }
      await refetch();
      await refetchMetrics();
      toast.success('Asset added successfully!');
      setShowAddAsset(false);
    } catch (error) {
      toast.error('Failed to add asset');
    }
  };

  const handleDeleteAsset = async (assetId) => {
    try {
      await portfolioService.deleteAsset(assetId);
      await refetch();
      await refetchMetrics();
      toast.success('Asset removed successfully!');
    } catch (error) {
      toast.error('Failed to remove asset');
    }
  };

  const handleUpdateHorizon = async () => {
    try {
      await portfolioService.createPortfolio({
        assets: portfolio.assets,
        investmentHorizon: investmentHorizon
      });
      await refetch();
      toast.success('Investment horizon updated!');
      setEditMode(false);
    } catch (error) {
      toast.error('Failed to update investment horizon');
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  const portfolioChartData = portfolio?.assets?.map(asset => ({
    name: asset.assetType,
    value: asset.percentage,
    color: CHART_COLORS[asset.assetType.toLowerCase()] || CHART_COLORS.primary
  })) || [];

  const assetTypeData = portfolio?.assets?.reduce((acc, asset) => {
    const existing = acc.find(item => item.type === asset.assetType);
    if (existing) {
      existing.percentage += asset.percentage;
    } else {
      acc.push({ type: asset.assetType, percentage: asset.percentage });
    }
    return acc;
  }, []) || [];

  return (
    <div className="portfolio-container fade-in">
      <div className="page-header">
        <div className="header-content">
          <Briefcase size={40} className="header-icon" />
          <div>
            <h1 className="page-title">Portfolio Management</h1>
            <p className="page-subtitle">Track and analyze your investment portfolio</p>
          </div>
        </div>
        <button 
          className="primary-button"
          onClick={() => setShowAddAsset(!showAddAsset)}
        >
          <Plus size={20} />
          Add Asset
        </button>
      </div>

      {/* Add Asset Modal */}
      {showAddAsset && (
        <AddAsset 
          onAdd={handleAddAsset}
          onClose={() => setShowAddAsset(false)}
          existingAssets={portfolio?.assets || []}
        />
      )}

      {/* Portfolio Summary */}
      {portfolio && (
        <>
          <div className="summary-cards">
            <div className="summary-card blue">
              <div className="summary-icon">
                <TrendingUp size={32} />
              </div>
              <div className="summary-content">
                <h3>Total Assets</h3>
                <p className="summary-value">{portfolio.assets?.length || 0}</p>
              </div>
            </div>

            <div className="summary-card green">
              <div className="summary-icon">
                <PieChartIcon size={32} />
              </div>
              <div className="summary-content">
                <h3>Diversification Score</h3>
                <p className="summary-value">{portfolio.diversificationScore || 0}/100</p>
              </div>
            </div>

            <div className="summary-card purple">
              <div className="summary-icon">
                <AlertCircle size={32} />
              </div>
              <div className="summary-content">
                <h3>Portfolio Risk</h3>
                <p className="summary-value">{portfolio.portfolioRiskScore || 0}/100</p>
              </div>
            </div>

            <div className="summary-card orange">
              <div className="summary-icon">
                <Briefcase size={32} />
              </div>
              <div className="summary-content">
                <h3>Investment Horizon</h3>
                <div className="horizon-control">
                  {editMode ? (
                    <>
                      <input
                        type="number"
                        value={investmentHorizon}
                        onChange={(e) => setInvestmentHorizon(parseInt(e.target.value))}
                        min="1"
                        max="50"
                        className="horizon-input"
                      />
                      <button onClick={handleUpdateHorizon} className="save-horizon-btn">
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="summary-value">{portfolio.investmentHorizon} Years</p>
                      <button onClick={() => {
                        setInvestmentHorizon(portfolio.investmentHorizon);
                        setEditMode(true);
                      }} className="edit-horizon-btn">
                        Edit
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-section">
            <div className="chart-card">
              <h2 className="chart-title">Portfolio Allocation</h2>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={portfolioChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                    outerRadius={120}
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

            <div className="chart-card">
              <h2 className="chart-title">Asset Type Distribution</h2>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={assetTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="percentage" fill={CHART_COLORS.primary} animationBegin={0} animationDuration={800} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Risk Metrics */}
          {metrics && (
            <div className="metrics-section">
              <h2 className="section-title">Risk Metrics</h2>
              <div className="metrics-grid">
                <div className="metric-card">
                  <h4>Portfolio Risk Score</h4>
                  <div className="metric-value">{metrics.portfolioRiskScore}/100</div>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill risk"
                      style={{ width: `${metrics.portfolioRiskScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="metric-card">
                  <h4>Diversification Score</h4>
                  <div className="metric-value">{metrics.diversificationScore}/100</div>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill diversification"
                      style={{ width: `${metrics.diversificationScore}%` }}
                    ></div>
                  </div>
                </div>

                <div className="metric-card">
                  <h4>Risk Alignment</h4>
                  <div className="metric-value">{metrics.riskAlignmentScore}/100</div>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill alignment"
                      style={{ width: `${metrics.riskAlignmentScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Concentration Warnings */}
              {metrics.concentrationWarnings && metrics.concentrationWarnings.length > 0 && (
                <div className="warnings-section">
                  <h3 className="warnings-title">
                    <AlertCircle size={24} />
                    Concentration Warnings
                  </h3>
                  <div className="warnings-list">
                    {metrics.concentrationWarnings.map((warning, index) => (
                      <div key={index} className="warning-item">
                        <AlertCircle size={20} />
                        <p>{warning.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Asset List */}
          <AssetList 
            assets={portfolio.assets}
            onDelete={handleDeleteAsset}
          />
        </>
      )}

      {/* Empty State */}
      {!portfolio && (
        <div className="empty-state">
          <Briefcase size={64} />
          <h3>No Portfolio Found</h3>
          <p>Start building your portfolio by adding your first asset.</p>
          <button 
            className="primary-button large"
            onClick={() => setShowAddAsset(true)}
          >
            <Plus size={20} />
            Add First Asset
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <div className="disclaimer-footer">
        <AlertCircle size={20} />
        <p>
          <strong>Disclaimer:</strong> Portfolio analysis is for educational purposes only. 
          This is not investment advice. Consult financial professionals before making investment decisions.
        </p>
      </div>
    </div>
  );
};

export default Portfolio;