class StockApiService {
  constructor() {
    this.apiKey = process.env.STOCK_API_KEY;
    this.baseUrl = process.env.STOCK_API_BASE_URL;
  }

  // Get current stock price - MOCK DATA for now
  async getCurrentPrice(symbol) {
    try {
      // TEMPORARY: Return mock data
      // Replace this with actual API call once you have the API key
      console.log(`Fetching mock data for ${symbol}`);
      
      return {
        symbol: symbol,
        price: Math.random() * 200 + 100,
        change: (Math.random() - 0.5) * 10,
        changePercent: (Math.random() - 0.5) * 5,
        volume: Math.floor(Math.random() * 10000000),
        lastUpdate: new Date().toISOString()
      };

      /* UNCOMMENT THIS WHEN YOU HAVE API KEY
      const axios = require('axios');
      const response = await axios.get(this.baseUrl, {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol: symbol,
          apikey: this.apiKey
        }
      });

      const quote = response.data['Global Quote'];
      
      if (!quote || !quote['05. price']) {
        throw new Error(`No data found for symbol: ${symbol}`);
      }

      return {
        symbol: symbol,
        price: parseFloat(quote['05. price']),
        change: parseFloat(quote['09. change']),
        changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
        volume: parseInt(quote['06. volume']),
        lastUpdate: quote['07. latest trading day']
      };
      */
    } catch (error) {
      console.error(`Error fetching price for ${symbol}:`, error.message);
      throw new Error(`Failed to fetch stock data for ${symbol}`);
    }
  }

  // Get multiple stock prices
  async getMultiplePrices(symbols) {
    try {
      const promises = symbols.map(symbol => this.getCurrentPrice(symbol));
      const results = await Promise.allSettled(promises);
      
      return results
        .filter(result => result.status === 'fulfilled')
        .map(result => result.value);
    } catch (error) {
      console.error('Error fetching multiple prices:', error.message);
      throw new Error('Failed to fetch market data');
    }
  }

  // Get market volatility indicator (simplified)
  async getMarketVolatility() {
    try {
      // TEMPORARY: Return mock data
      const volatility = Math.random() * 3;
      
      let volatilityLevel;
      if (volatility < 1) volatilityLevel = 'Low';
      else if (volatility < 2) volatilityLevel = 'Moderate';
      else volatilityLevel = 'High';
      
      return {
        level: volatilityLevel,
        value: volatility.toFixed(2),
        description: `Current market volatility is ${volatilityLevel.toLowerCase()} based on simulated data.`
      };
    } catch (error) {
      console.error('Error calculating volatility:', error.message);
      return {
        level: 'Unknown',
        value: 'N/A',
        description: 'Unable to calculate current market volatility.'
      };
    }
  }

  // Get intraday data for chart (optional)
  async getIntradayData(symbol, interval = '60min') {
    try {
      // TEMPORARY: Return mock data
      const data = [];
      const now = new Date();
      
      for (let i = 9; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        const basePrice = 150 + Math.random() * 20;
        data.push({
          time: time.toISOString(),
          open: basePrice,
          high: basePrice + Math.random() * 5,
          low: basePrice - Math.random() * 5,
          close: basePrice + (Math.random() - 0.5) * 3,
          volume: Math.floor(Math.random() * 1000000)
        });
      }
      
      return data;
    } catch (error) {
      console.error(`Error fetching intraday data for ${symbol}:`, error.message);
      throw new Error(`Failed to fetch intraday data for ${symbol}`);
    }
  }
}

module.exports = new StockApiService();