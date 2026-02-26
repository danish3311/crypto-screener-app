# 🖥️ Crypto Nexus Server

Node.js backend server for the Crypto Nexus application. Handles API requests to TradingView and serves data to the React frontend.

## 🚀 Features

- **Proxy Server**: Handles CORS issues by proxying requests to TradingView
- **Caching**: Caches data for 30 seconds to reduce API calls
- **Error Handling**: Graceful fallback to cached data if API fails
- **Health Monitoring**: Health check endpoint for monitoring
- **Stats API**: Additional endpoint for market statistics

## 📦 Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

## 🎯 Running the Server

### Production Mode
```bash
npm start
```

### Development Mode (with auto-restart)
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### GET `/api/crypto`
Fetches cryptocurrency data from TradingView

**Response:**
```json
{
  "success": true,
  "data": [...],
  "cached": false,
  "timestamp": 1234567890
}
```

### GET `/api/health`
Server health check

**Response:**
```json
{
  "status": "OK",
  "uptime": 1234.56,
  "timestamp": 1234567890,
  "cache": {
    "hasData": true,
    "lastFetch": 1234567890,
    "age": 5000
  }
}
```

### GET `/api/stats`
Market statistics

**Response:**
```json
{
  "success": true,
  "stats": {
    "totalCoins": 100,
    "totalMarketCap": 1234567890,
    "gainers": 45,
    "losers": 55,
    "topGainer": {...},
    "topLoser": {...}
  }
}
```

## ⚙️ Configuration

### Port
Change the port in `server.js`:
```javascript
const PORT = process.env.PORT || 5000;
```

Or set the `PORT` environment variable:
```bash
PORT=8080 npm start
```

### Cache Duration
Modify the cache duration in `server.js`:
```javascript
const CACHE_DURATION = 30000; // 30 seconds
```

## 🔧 Technical Details

- **Framework**: Express.js
- **CORS**: Enabled for frontend access
- **Fetch**: node-fetch for API requests
- **Caching**: In-memory caching with timestamp validation

## 🛡️ Error Handling

The server includes comprehensive error handling:
- Returns cached data if API fails
- Graceful shutdown on SIGTERM/SIGINT
- Detailed error logging
- Fallback responses

## 📊 Data Flow

```
React Frontend → Node.js Server → TradingView API
                       ↓
                   Cache Layer
                       ↓
              Transformed Data → React Frontend
```

## 🔍 Monitoring

Monitor server health:
```bash
curl http://localhost:5000/api/health
```

Check cache status and uptime in the response.

## 🚨 Troubleshooting

### Port already in use
```bash
# Find and kill the process using port 5000
# Linux/Mac:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### API Connection Issues
- Check internet connection
- Verify TradingView API is accessible
- Check server logs for detailed errors

### CORS Issues
CORS is enabled by default for all origins. To restrict:
```javascript
app.use(cors({
  origin: 'http://localhost:3000'
}));
```

## 📝 Logging

The server logs:
- Startup information
- Cache hits/misses
- API errors
- Data fetch operations

## 🔐 Security Notes

For production deployment:
- Add rate limiting
- Implement API authentication
- Use environment variables for sensitive data
- Enable HTTPS
- Restrict CORS to specific origins

## 📄 License

MIT
