const express = require('express');
const {
  getStockPrices,
  getSingleStockPrice,
  getMarketVolatility,
  getIntradayData
} = require('../controllers/marketController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/prices', protect, getStockPrices);
router.get('/price/:symbol', protect, getSingleStockPrice);
router.get('/volatility', protect, getMarketVolatility);
router.get('/intraday/:symbol', protect, getIntradayData);

module.exports = router;