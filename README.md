# 🚀 Crypto Nexus - Real-Time Cryptocurrency Screener

A modern, real-time cryptocurrency screener built with React.js and Node.js, powered by TradingView's Scanner API. Features a stunning cyberpunk-neon design with live market data updates.

![Crypto Nexus](screenshot.png)

## ✨ Features

- 📊 **Real-time Data**: Live cryptocurrency prices from TradingView API
- 🔄 **Auto-refresh**: Updates every 30 seconds automatically
- 🔍 **Search**: Filter cryptocurrencies instantly
- 📈 **Sortable Columns**: Sort by rank, price, 24h change, market cap, volume
- 💎 **Tech Ratings**: Technical analysis ratings (Strong Buy, Buy, Neutral, Sell, Strong Sell)
- 🎨 **Cyberpunk Design**: Stunning neon-themed UI with smooth animations
- 📱 **Responsive**: Works perfectly on desktop and mobile devices
- 🖥️ **Node.js Backend**: Handles API requests and caching

## 🏗️ Architecture

```
React Frontend (Port 3000) ←→ Node.js Backend (Port 5000) ←→ TradingView API
```

- **Frontend**: React app with modern UI
- **Backend**: Express.js server with caching and error handling
- **API**: TradingView Scanner API for real-time data

## 🛠️ Tech Stack

### Frontend
- React 18.2.0
- Lucide React (Icons)
- CSS3 with custom animations
- Google Fonts (Orbitron + Rajdhani)

### Backend
- Node.js
- Express.js
- CORS
- node-fetch

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Clone/Extract the Project
```bash
cd crypto-screener-app
```

### Step 2: Install Backend Dependencies
```bash
cd server
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ..
npm install
```

## 🚀 Running the Application

You need to run **BOTH** the backend server and frontend app.

### Option 1: Run Both Manually (Recommended)

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm start
```
Server will run on http://localhost:5000

**Terminal 2 - Start Frontend App:**
```bash
npm start
```
App will run on http://localhost:3000

### Option 2: Using npm-run-all (Alternative)

Install npm-run-all:
```bash
npm install -g npm-run-all
```

Add to root package.json scripts:
```json
"scripts": {
  "start:server": "cd server && npm start",
  "start:client": "npm start",
  "dev": "npm-run-all --parallel start:server start:client"
}
```

Then run:
```bash
npm run dev
```

## 🎯 Usage

1. **Start the backend server** (Terminal 1)
2. **Start the frontend app** (Terminal 2)
3. **Open browser** at http://localhost:3000
4. The app will automatically fetch data from the backend
5. Data refreshes every 30 seconds

## 📡 API Endpoints

### Backend Server (http://localhost:5000)

- `GET /api/crypto` - Fetch all cryptocurrency data
- `GET /api/health` - Server health check
- `GET /api/stats` - Market statistics

## 🔧 Configuration

### Backend Port
Edit `server/server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

### Frontend API URL
Edit `src/App.js`:
```javascript
const response = await fetch('http://localhost:5000/api/crypto');
```

### Update Frequency
Edit `src/App.js`:
```javascript
const interval = setInterval(() => {
  fetchCryptoData();
  setLastUpdate(new Date());
}, 30000); // 30 seconds
```

### Cache Duration (Backend)
Edit `server/server.js`:
```javascript
const CACHE_DURATION = 30000; // 30 seconds
```

## 📊 Features Breakdown

### Stats Dashboard
- Total Market Cap
- Number of Coins Tracked
- 24h Gainers Count
- 24h Losers Count

### Coin Information
- Rank
- Name & Symbol
- Current Price
- 24h Price Change %
- Market Capitalization
- 24h Trading Volume
- Technical Rating

## 🎨 Design Features

- **Neon Glow Effects**: Purple neon theme throughout
- **Animated Grid Background**: Subtle moving grid pattern
- **Smooth Transitions**: Hover effects and animations
- **Custom Fonts**: Orbitron (headers) + Rajdhani (body)
- **Color-coded Changes**: Green for gains, Red for losses
- **Technical Ratings**: Visual badges for market sentiment

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1400px+)
- Tablet (768px - 1399px)
- Mobile (< 768px)

## 🚨 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Make sure you ran `npm install` in the `server` folder
- Check for error messages in the terminal

### Frontend can't connect to backend
- Ensure backend server is running on port 5000
- Check browser console for CORS errors
- Verify the API URL in `App.js` is correct

### CORS Errors
The backend has CORS enabled. If you still see errors:
- Make sure backend is running
- Check the CORS configuration in `server/server.js`

### Port 3000 is already in use
- Close other apps using port 3000, OR
- The app will ask if you want to use a different port - type 'Y'

## 📦 Building for Production

### Backend
The backend can run as-is in production. Consider:
- Adding rate limiting
- Implementing authentication
- Using a process manager (PM2)
- Setting up environment variables

### Frontend
```bash
npm run build
```
Creates optimized build in the `build` folder.

### Deployment
- Deploy backend to a Node.js hosting service (Heroku, DigitalOcean, AWS)
- Deploy frontend to static hosting (Vercel, Netlify, Cloudflare Pages)
- Update API URL in frontend to point to production backend

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Data powered by [TradingView](https://www.tradingview.com/)
- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)

## 📧 Support

For issues or questions, please open an issue on the GitHub repository.

---

**Made with ⚡ React and Node.js**
