import api from './api';

const riskService = {
  createRiskProfile: async (questionnaire) => {
    const response = await api.post('/risk/profile', { questionnaire });
    return response.data.data;
  },

  getRiskProfile: async () => {
    const response = await api.get('/risk/profile');
    return response.data.data;
  },

  getRiskHistory: async () => {
    const response = await api.get('/risk/history');
    return response.data.data;
  },

  getRiskMismatch: async () => {
    const response = await api.get('/risk/mismatch');
    return response.data.data;
  }
};

export default riskService;