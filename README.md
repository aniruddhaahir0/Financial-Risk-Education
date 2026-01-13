# Financial Risk Education Platform

A comprehensive MERN stack application for educational financial risk assessment and portfolio analysis.

## 🎯 Project Overview

This platform helps users understand their investment risk tolerance and portfolio risk exposure through:
- Personalized risk assessment questionnaires
- AI-powered risk personality interpretation (OpenAI API)
- Portfolio risk analysis and diversification metrics
- Live market data for educational context (Free Stock API)
- Stress scenario simulations
- Behavioral finance bias identification

**IMPORTANT:** This system provides educational risk awareness only. It is NOT financial advice.

## 🛠️ Technology Stack

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **OpenAI API** - Risk analysis and behavioral insights
- **Stock Market API** - Live market data (Alpha Vantage/Twelve Data)
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Lucide React** - Icons
- **React Toastify** - Notifications

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- OpenAI API Key
- Stock Market API Key (Alpha Vantage or similar)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `config/config.env` file:
```env
NODE_ENV=development
PORT=5000

# MongoDB
MONGO_URI=mongodb://localhost:27017/financial_risk_edu

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

# OpenAI API
OPENAI_API_KEY=your_openai_api_key_here

# Stock Market API
STOCK_API_KEY=your_alpha_vantage_api_key_here
STOCK_API_BASE_URL=https://www.alphavantage.co/query

# CORS
CLIENT_URL=http://localhost:3000
```

4. Start MongoDB (if local):
```bash
mongod
```

5. Run backend:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Run frontend:
```bash
npm start
```

Frontend runs on `http://localhost:3000`

## 🔑 API Keys

### OpenAI API
1. Visit https://platform.openai.com/
2. Create account and generate API key
3. Add to `backend/config/config.env`

### Stock Market API (Alpha Vantage)
1. Visit https://www.alphavantage.co/support/#api-key
2. Get free API key
3. Add to `backend/config/config.env`

**Alternative Stock APIs:**
- Twelve Data: https://twelvedata.com/
- Yahoo Finance (via RapidAPI)
- IEX Cloud

## 🚀 Features

### 1. User Authentication
- Secure registration and login
- JWT-based authentication
- Password encryption
- User profile management

### 2. Risk Assessment
- Interactive questionnaire
- AI-powered personality interpretation
- Behavioral bias identification
- Risk score calculation (0-100)
- Risk categories: Conservative, Moderate, Aggressive

### 3. Portfolio Management
- Add/remove assets
- Asset allocation tracking
- Diversification scoring
- Concentration risk warnings
- Multiple asset types support

### 4. Risk Analysis
- Portfolio vs. personal risk mismatch detection
- AI-generated risk explanations
- Time horizon impact analysis
- Volatility exposure assessment

### 5. Market Data
- Live stock prices
- Daily percentage changes
- Market volatility indicators
- Educational context (not trading signals)

### 6. Stress Scenarios
- Market crash simulations
- Volatility spike analysis
- Sector crisis scenarios
- AI-generated impact explanations

## 📁 Project Structure
```
financial-risk-education/
├── backend/
│   ├── config/          # Configuration files
│   ├── controllers/     # Request handlers
│   ├── models/          # Database schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── middleware/      # Auth & error handling
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API calls
│   │   ├── context/     # State management
│   │   ├── hooks/       # Custom hooks
│   │   ├── utils/       # Utilities
│   │   └── App.jsx      # Main component
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP security headers (Helmet)
- Rate limiting
- Input validation
- CORS protection
- Environment variable protection

## ⚠️ Legal Disclaimer

**THIS APPLICATION IS FOR EDUCATIONAL PURPOSES ONLY**

- NOT financial advice
- NOT investment recommendations
- NOT a licensed financial advisory service
- Does NOT predict future returns
- Does NOT recommend buying/selling

Users should consult qualified financial professionals before making investment decisions.

## 🎨 Design Features

- Responsive design (mobile-friendly)
- Smooth animations and transitions
- Professional gradient themes
- Interactive charts and visualizations
- Clean, modern UI/UX
- Accessible color contrasts

## 🧪 Testing

Run backend tests:
```bash
cd backend
npm test
```

Run frontend tests:
```bash
cd frontend
npm test
```

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Risk Profile
- `POST /api/risk/profile` - Create/update risk profile
- `GET /api/risk/profile` - Get risk profile
- `GET /api/risk/history` - Get risk history
- `GET /api/risk/mismatch` - Get risk mismatch analysis

### Portfolio
- `POST /api/portfolio` - Create/update portfolio
- `GET /api/portfolio` - Get portfolio
- `GET /api/portfolio/metrics` - Get risk metrics
- `GET /api/portfolio/stress-scenario` - Get stress scenario
- `POST /api/portfolio/asset` - Add asset
- `DELETE /api/portfolio/asset/:id` - Delete asset

### Market Data
- `POST /api/market/prices` - Get multiple stock prices
- `GET /api/market/price/:symbol` - Get single stock price
- `GET /api/market/volatility` - Get market volatility
- `GET /api/market/intraday/:symbol` - Get intraday data

## 🤝 Contributing

This is an educational project. Contributions are welcome!

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

This project is for educational purposes. Use at your own risk.

## 👨‍💻 Support

For issues or questions:
- Open a GitHub issue
- Check documentation
- Review code comments

## 🌟 Acknowledgments

- OpenAI for GPT API
- Alpha Vantage for market data
- Recharts for visualizations
- Lucide for icons

---

**Remember:** This platform educates about risk. It does NOT provide financial advice.