// Placeholder for helper functions
exports.formatDate = (date) => {
  return new Date(date).toISOString();
};

exports.calculatePercentage = (value, total) => {
  return ((value / total) * 100).toFixed(2);
};