import React, { useState } from 'react';
import { useApi } from '../../hooks/useApi';
import riskService from '../../services/riskService';
import portfolioService from '../../services/portfolioService';
import PersonalitySection from './PersonalitySection';
import PortfolioRisk from './PortfolioRisk';
import { Brain, FileQuestion, Save, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import LoadingSpinner from '../Shared/LoadingSpinner';
import './RiskAnalysis.css';

const RiskAnalysis = () => {
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [questionnaire, setQuestionnaire] = useState({
    lossComfort: 3,
    goalPriority: 'balanced',
    marketReaction: 'hold_steady',
    knowledgeLevel: 3
  });
  const [loading, setLoading] = useState(false);

  const { data: riskProfile, loading: profileLoading, refetch: refetchProfile } = useApi(
    riskService.getRiskProfile,
    null,
    []
  );

  const { data: portfolio } = useApi(
    portfolioService.getPortfolio,
    null,
    []
  );

  const { data: riskMismatch, refetch: refetchMismatch } = useApi(
    riskService.getRiskMismatch,
    null,
    []
  );

  const handleQuestionnaireChange = (field, value) => {
    setQuestionnaire(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitQuestionnaire = async () => {
    setLoading(true);
    try {
      await riskService.createRiskProfile(questionnaire);
      await refetchProfile();
      await refetchMismatch();
      toast.success('Risk profile updated successfully!');
      setShowQuestionnaire(false);
    } catch (error) {
      toast.error('Failed to update risk profile');
    } finally {
      setLoading(false);
    }
  };

  if (profileLoading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="risk-analysis-container fade-in">
      <div className="page-header">
        <div className="header-content">
          <Brain size={40} className="header-icon" />
          <div>
            <h1 className="page-title">Risk Analysis</h1>
            <p className="page-subtitle">Understanding your risk personality and portfolio alignment</p>
          </div>
        </div>
        <button 
          className="primary-button"
          onClick={() => setShowQuestionnaire(!showQuestionnaire)}
        >
          <FileQuestion size={20} />
          {riskProfile ? 'Retake Assessment' : 'Start Assessment'}
        </button>
      </div>

      {/* Risk Questionnaire */}
      {showQuestionnaire && (
        <div className="questionnaire-card slide-in-right">
          <h2 className="section-title">Risk Assessment Questionnaire</h2>
          <p className="section-description">
            Answer these questions to help us understand your risk tolerance and investment personality.
          </p>

          <div className="questionnaire-form">
            {/* Question 1: Loss Comfort */}
            <div className="question-group">
              <label className="question-label">
                1. How comfortable are you with potential investment losses?
              </label>
              <div className="slider-container">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={questionnaire.lossComfort}
                  onChange={(e) => handleQuestionnaireChange('lossComfort', parseInt(e.target.value))}
                  className="slider"
                />
                <div className="slider-labels">
                  <span>Very Uncomfortable</span>
                  <span>Neutral</span>
                  <span>Very Comfortable</span>
                </div>
              </div>
            </div>

            {/* Question 2: Goal Priority */}
            <div className="question-group">
              <label className="question-label">
                2. What is your primary investment goal?
              </label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="goalPriority"
                    value="preservation"
                    checked={questionnaire.goalPriority === 'preservation'}
                    onChange={(e) => handleQuestionnaireChange('goalPriority', e.target.value)}
                  />
                  <span>Capital Preservation - Protect what I have</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="goalPriority"
                    value="income"
                    checked={questionnaire.goalPriority === 'income'}
                    onChange={(e) => handleQuestionnaireChange('goalPriority', e.target.value)}
                  />
                  <span>Income Generation - Regular returns</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="goalPriority"
                    value="balanced"
                    checked={questionnaire.goalPriority === 'balanced'}
                    onChange={(e) => handleQuestionnaireChange('goalPriority', e.target.value)}
                  />
                  <span>Balanced Growth - Mix of safety and growth</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="goalPriority"
                    value="growth"
                    checked={questionnaire.goalPriority === 'growth'}
                    onChange={(e) => handleQuestionnaireChange('goalPriority', e.target.value)}
                  />
                  <span>Aggressive Growth - Maximum returns</span>
                </label>
              </div>
            </div>

            {/* Question 3: Market Reaction */}
            <div className="question-group">
              <label className="question-label">
                3. If the market dropped 20%, what would you do?
              </label>
              <div className="radio-group">
                <label className="radio-option">
                  <input
                    type="radio"
                    name="marketReaction"
                    value="sell_all"
                    checked={questionnaire.marketReaction === 'sell_all'}
                    onChange={(e) => handleQuestionnaireChange('marketReaction', e.target.value)}
                  />
                  <span>Sell everything to prevent further losses</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="marketReaction"
                    value="sell_some"
                    checked={questionnaire.marketReaction === 'sell_some'}
                    onChange={(e) => handleQuestionnaireChange('marketReaction', e.target.value)}
                  />
                  <span>Sell some investments to reduce risk</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="marketReaction"
                    value="hold_steady"
                    checked={questionnaire.marketReaction === 'hold_steady'}
                    onChange={(e) => handleQuestionnaireChange('marketReaction', e.target.value)}
                  />
                  <span>Hold steady and wait for recovery</span>
                </label>
                <label className="radio-option">
                  <input
                    type="radio"
                    name="marketReaction"
                    value="buy_more"
                    checked={questionnaire.marketReaction === 'buy_more'}
                    onChange={(e) => handleQuestionnaireChange('marketReaction', e.target.value)}
                  />
                  <span>Buy more at lower prices</span>
                </label>
              </div>
            </div>

            {/* Question 4: Knowledge Level */}
            <div className="question-group">
              <label className="question-label">
                4. How would you rate your investment knowledge?
              </label>
              <div className="slider-container">
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={questionnaire.knowledgeLevel}
                  onChange={(e) => handleQuestionnaireChange('knowledgeLevel', parseInt(e.target.value))}
                  className="slider"
                />
                <div className="slider-labels">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Expert</span>
                </div>
              </div>
            </div>

            <button 
              className="submit-button"
              onClick={handleSubmitQuestionnaire}
              disabled={loading}
            >
              <Save size={20} />
              {loading ? 'Analyzing...' : 'Submit & Analyze'}
            </button>
          </div>
        </div>
      )}

      {/* Risk Profile Results */}
      {riskProfile && (
        <>
          <PersonalitySection riskProfile={riskProfile} />
          
          {portfolio && (
            <PortfolioRisk 
              portfolio={portfolio} 
              riskProfile={riskProfile}
            />
          )}

          {/* Risk Mismatch Analysis */}
          {riskMismatch && riskMismatch.mismatch > 15 && (
            <div className="mismatch-card">
              <div className="mismatch-header">
                <AlertCircle size={32} />
                <h3>Risk Mismatch Detected</h3>
              </div>
              <div className="mismatch-content">
                <div className="mismatch-scores">
                  <div className="score-item">
                    <span className="score-label">Your Risk Tolerance</span>
                    <span className="score-value">{riskMismatch.userRiskScore}</span>
                  </div>
                  <div className="score-divider">vs</div>
                  <div className="score-item">
                    <span className="score-label">Portfolio Risk Level</span>
                    <span className="score-value">{riskMismatch.portfolioRiskScore}</span>
                  </div>
                </div>
                <div className="mismatch-analysis">
                  <p>{riskMismatch.analysis}</p>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* No Profile Message */}
      {!riskProfile && !showQuestionnaire && (
        <div className="empty-state">
          <Brain size={64} />
          <h3>No Risk Profile Found</h3>
          <p>Complete the risk assessment questionnaire to get personalized insights about your investment personality.</p>
          <button 
            className="primary-button"
            onClick={() => setShowQuestionnaire(true)}
          >
            Start Assessment
          </button>
        </div>
      )}

      {/* Disclaimer */}
      <div className="disclaimer-footer">
        <AlertCircle size={20} />
        <p>
          <strong>Disclaimer:</strong> This analysis is for educational risk awareness only. 
          It is not financial or investment advice.
        </p>
      </div>
    </div>
  );
};

export default RiskAnalysis;