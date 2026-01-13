import api from './api';

const portfolioService = {
  createPortfolio: async (portfolioData) => {
    const response = await api.post('/portfolio', portfolioData);
    return response.data.data;
  },

  getPortfolio: async () => {
    const response = await api.get('/portfolio');
    return response.data.data;
  },

  getPortfolioMetrics: async () => {
    const response = await api.get('/portfolio/metrics');
    return response.data.data;
  },

  getStressScenario: async (scenarioType = 'market_crash') => {
    const response = await api.get(`/portfolio/stress-scenario?scenarioType=${scenarioType}`);
    return response.data.data;
  },

  addAsset: async (assetData) => {
    const response = await api.post('/portfolio/asset', assetData);
    return response.data.data;
  },

  deleteAsset: async (assetId) => {
    const response = await api.delete(`/portfolio/asset/${assetId}`);
    return response.data.data;
  }
};

export default portfolioService;