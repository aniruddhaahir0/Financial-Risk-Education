const stockApiService = require('../services/stockApiService');

// @desc    Get current stock prices
// @route   POST /api/market/prices
// @access  Private
exports.getStockPrices = async (req, res, next) => {
  try {
    const { symbols } = req.body;

    if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of stock symbols'
      });
    }

    const prices = await stockApiService.getMultiplePrices(symbols);

    res.status(200).json({
      success: true,
      data: prices,
      disclaimer: 'Data from free stock market API. For educational context only, not investment advice.'
    });
  } catch (error) {
    console.error('Get Stock Prices Error:', error);
    next(error);
  }
};

// @desc    Get single stock price
// @route   GET /api/market/price/:symbol
// @access  Private
exports.getSingleStockPrice = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const priceData = await stockApiService.getCurrentPrice(symbol);

    res.status(200).json({
      success: true,
      data: priceData,
      disclaimer: 'Short-term price movements reflect market volatility, not investment signals.'
    });
  } catch (error) {
    console.error('Get Single Stock Price Error:', error);
    next(error);
  }
};

// @desc    Get market volatility
// @route   GET /api/market/volatility
// @access  Private
exports.getMarketVolatility = async (req, res, next) => {
  try {
    const volatility = await stockApiService.getMarketVolatility();

    res.status(200).json({
      success: true,
      data: volatility
    });
  } catch (error) {
    console.error('Get Market Volatility Error:', error);
    next(error);
  }
};

// @desc    Get intraday data for charting
// @route   GET /api/market/intraday/:symbol
// @access  Private
exports.getIntradayData = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const { interval } = req.query;

    const data = await stockApiService.getIntradayData(
      symbol,
      interval || '60min'
    );

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error('Get Intraday Data Error:', error);
    next(error);
  }
};