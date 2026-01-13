import api from './api';

const marketService = {
  getStockPrices: async (symbols) => {
    const response = await api.post('/market/prices', { symbols });
    return response.data;
  },

  getSingleStockPrice: async (symbol) => {
    const response = await api.get(`/market/price/${symbol}`);
    return response.data;
  },

  getMarketVolatility: async () => {
    const response = await api.get('/market/volatility');
    return response.data.data;
  },

  getIntradayData: async (symbol, interval = '60min') => {
    const response = await api.get(`/market/intraday/${symbol}?interval=${interval}`);
    return response.data.data;
  }
};

export default marketService;