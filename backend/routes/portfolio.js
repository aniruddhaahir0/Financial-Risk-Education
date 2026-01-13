const express = require('express');
const {
  createPortfolio,
  getPortfolio,
  getPortfolioMetrics,
  getStressScenario,
  addAsset,
  deleteAsset
} = require('../controllers/portfolioController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createPortfolio);
router.get('/', protect, getPortfolio);
router.get('/metrics', protect, getPortfolioMetrics);
router.get('/stress-scenario', protect, getStressScenario);
router.post('/asset', protect, addAsset);
router.delete('/asset/:assetId', protect, deleteAsset);

module.exports = router;