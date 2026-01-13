const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

class OpenAIService {
  
 
  async analyzeRiskPersonality(userData, riskScore, riskCategory) {
    const prompt = `
You are a Financial Risk Education Assistant. Analyze the following user profile:

User Profile:
- Age: ${userData.age}
- Income Stability: ${userData.incomeStability}
- Experience Level: ${userData.experienceLevel}
- Risk Score: ${riskScore}/100
- Risk Category: ${riskCategory}

Provide a detailed analysis covering:
1. What this risk personality means
2. Expected emotional reactions during market ups and downs
3. Potential behavioral biases (fear, overconfidence, herd behavior)
4. General educational insights (NO specific financial advice)

Format your response as JSON with keys: personalityInterpretation, emotionalReactions, behavioralBiases (array), recommendations.

Remember: This is for education only, not financial advice.
`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a Financial Risk Education Assistant. You explain risk, behavior, and volatility without giving investment advice."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      const response = completion.choices[0].message.content;
      return JSON.parse(response);
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to analyze risk personality');
    }
  }

  async analyzePortfolioRisk(portfolio, userRiskScore) {
    const assetsSummary = portfolio.assets.map(a => 
      `${a.assetType}: ${a.percentage}%`
    ).join(', ');

    const prompt = `
Analyze this investment portfolio from a risk education perspective:

Portfolio Composition:
${assetsSummary}

Investment Horizon: ${portfolio.investmentHorizon} years
User Risk Score: ${userRiskScore}/100

Provide educational analysis on:
1. Concentration risk
2. Diversification level
3. Volatility exposure
4. How time horizon affects risk

Format as JSON with keys: concentrationRisk, diversificationLevel, volatilityExposure, timeHorizonImpact.

NO investment advice - education only.
`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a Financial Risk Education Assistant focused on portfolio risk education."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800
      });

      const response = completion.choices[0].message.content;
      return JSON.parse(response);
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to analyze portfolio risk');
    }
  }

  
  async generateStressScenario(portfolio, scenarioType = 'market_crash') {
    const scenarios = {
      market_crash: 'a sudden 15% market decline over 2 weeks',
      volatility_spike: 'increased market volatility with daily swings of 3-5%',
      sector_crisis: 'a crisis in a major economic sector'
    };

    const prompt = `
Explain how this portfolio might behave during ${scenarios[scenarioType]}:

Portfolio: ${portfolio.assets.map(a => `${a.assetType} ${a.percentage}%`).join(', ')}
Time Horizon: ${portfolio.investmentHorizon} years

Provide:
1. How each asset class might react
2. Emotional preparedness guidance
3. Uncertainty and recovery variability

Use calm, educational language. NO fear-mongering. NO specific advice.

Respond with a clear narrative explanation (not JSON).
`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a Financial Risk Education Assistant explaining stress scenarios calmly."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 600
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to generate stress scenario');
    }
  }

  // Explain risk mismatch
  async explainRiskMismatch(userRiskScore, portfolioRiskScore) {
    const difference = Math.abs(userRiskScore - portfolioRiskScore);
    const direction = portfolioRiskScore > userRiskScore ? 'higher' : 'lower';

    const prompt = `
A user has a personal risk tolerance score of ${userRiskScore}/100, but their portfolio has a risk level of ${portfolioRiskScore}/100.

The portfolio risk is ${direction} than their comfort level by ${difference} points.

Explain:
1. What this mismatch means
2. Potential emotional stress and decision-making pressure
3. The importance of awareness (not correction)

Be respectful and educational. NO specific recommendations.

Respond with a narrative explanation.
`;

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4",
        messages: [
          {
            role: "system",
            content: "You are a Financial Risk Education Assistant focused on risk awareness."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to explain risk mismatch');
    }
  }
}

module.exports = new OpenAIService();