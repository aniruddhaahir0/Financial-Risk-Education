// Debug script to find undefined exports

console.log('=== Checking Auth Controller ===');
try {
  const authController = require('./controllers/authController');
  console.log('Auth Controller exports:', Object.keys(authController));
} catch (e) {
  console.error('Auth Controller ERROR:', e.message);
}

console.log('\n=== Checking Risk Controller ===');
try {
  const riskController = require('./controllers/riskController');
  console.log('Risk Controller exports:', Object.keys(riskController));
} catch (e) {
  console.error('Risk Controller ERROR:', e.message);
}

console.log('\n=== Checking Portfolio Controller ===');
try {
  const portfolioController = require('./controllers/portfolioController');
  console.log('Portfolio Controller exports:', Object.keys(portfolioController));
} catch (e) {
  console.error('Portfolio Controller ERROR:', e.message);
}

console.log('\n=== Checking Market Controller ===');
try {
  const marketController = require('./controllers/marketController');
  console.log('Market Controller exports:', Object.keys(marketController));
} catch (e) {
  console.error('Market Controller ERROR:', e.message);
}