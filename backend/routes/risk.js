const express = require('express');
const {
  createRiskProfile,
  getRiskProfile,
  getRiskHistory,
  getRiskMismatch
} = require('../controllers/riskController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/profile', protect, createRiskProfile);
router.get('/profile', protect, getRiskProfile);
router.get('/history', protect, getRiskHistory);
router.get('/mismatch', protect, getRiskMismatch);

module.exports = router;