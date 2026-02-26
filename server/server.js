const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Cache for storing data
let cachedData = null;
let lastFetchTime = null;
const CACHE_DURATION = 30000; // 30 seconds

// TradingView API endpoint
const TRADINGVIEW_API = 'https://scanner.tradingview.com/coin/scan';

// API payload for TradingView
const getPayload = () => ({
  "columns": [
    "ticker-view",
    "crypto_total_rank",
    "close",
    "type",
    "typespecs",
    "pricescale",
    "minmov",
    "fractional",
    "minmove2",
    "currency",
    "24h_close_change|5",
    "market_cap_calc",
    "fundamental_currency_code",
    "24h_vol_cmc",
    "circulating_supply",
    "24h_vol_to_market_cap",
    "socialdominance",
    "crypto_common_categories.tr",
    "TechRating_1D",
    "TechRating_1D.tr"
  ],
  "ignore_unknown_fields": false,
  "options": {
    "lang": "en"
  },
  "range": [0, 100],
  "sort": {
    "sortBy": "crypto_total_rank",
    "sortOrder": "asc"
  },
  "symbols": {},
  "markets": ["coin"]
});

// Fetch data from TradingView
const fetchTradingViewData = async () => {
  try {
    const response = await fetch(TRADINGVIEW_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      body: JSON.stringify(getPayload())
    });

    if (!response.ok) {
      throw new Error(`TradingView API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Log the first item to see the structure
    if (data.data && data.data.length > 0) {
      console.log('Sample data item:', JSON.stringify(data.data[0], null, 2));
      console.log('First ticker value:', data.data[0].d[0]);
      console.log('Type of ticker:', typeof data.data[0].d[0]);
    }
    
    // Transform the data
    const transformedCoins = data.data.map((item, index) => {
      const d = item.d;
      
      // d[0] is the ticker-view object which contains symbol info
      const tickerData = d[0];
      let tickerString = '';
      let symbolName = '';
      
      if (typeof tickerData === 'object' && tickerData !== null) {
        // Extract symbol from object - it could be in different properties
        tickerString = tickerData.symbol || tickerData.s || tickerData.ticker || '';
        symbolName = tickerData.short_name || tickerData.name || tickerString.split(':').pop() || '';
      } else {
        tickerString = String(tickerData);
        symbolName = tickerString.split(':').pop() || tickerString;
      }
      
      // Log first item for debugging
      if (index === 0) {
        console.log('First coin ticker data:', tickerData);
        console.log('Extracted ticker:', tickerString);
        console.log('Extracted symbol:', symbolName);
      }
      
      return {
        ticker: tickerString,
        symbol: symbolName,
        rank: d[1],
        price: d[2],
        type: d[3],
        currency: d[9],
        change24h: d[10],
        marketCap: d[11],
        fundamentalCurrency: d[12],
        volume24h: d[13],
        circulatingSupply: d[14],
        volumeToMarketCap: d[15],
        socialDominance: d[16],
        categories: d[17],
        techRating: d[18],
        techRatingText: d[19]
      };
    });

    return transformedCoins;
  } catch (error) {
    console.error('Error fetching TradingView data:', error);
    throw error;
  }
};

// Main API endpoint
app.get('/api/crypto', async (req, res) => {
  try {
    const now = Date.now();
    
    // Use cached data if available and fresh
    if (cachedData && lastFetchTime && (now - lastFetchTime) < CACHE_DURATION) {
      console.log('Serving cached data');
      return res.json({
        success: true,
        data: cachedData,
        cached: true,
        timestamp: lastFetchTime
      });
    }

    // Fetch fresh data
    console.log('Fetching fresh data from TradingView...');
    const coins = await fetchTradingViewData();
    
    // Update cache
    cachedData = coins;
    lastFetchTime = now;
    
    res.json({
      success: true,
      data: coins,
      cached: false,
      timestamp: now
    });
  } catch (error) {
    console.error('API Error:', error);
    
    // If we have cached data, return it even if stale
    if (cachedData) {
      return res.json({
        success: true,
        data: cachedData,
        cached: true,
        stale: true,
        timestamp: lastFetchTime,
        error: 'Failed to fetch fresh data, serving cached data'
      });
    }
    
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch cryptocurrency data'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: Date.now(),
    cache: {
      hasData: !!cachedData,
      lastFetch: lastFetchTime,
      age: lastFetchTime ? Date.now() - lastFetchTime : null
    }
  });
});

// Stats endpoint
app.get('/api/stats', async (req, res) => {
  try {
    if (!cachedData) {
      return res.status(503).json({
        success: false,
        error: 'No data available yet'
      });
    }

    const totalMarketCap = cachedData.reduce((acc, coin) => acc + (coin.marketCap || 0), 0);
    const gainers = cachedData.filter(c => c.change24h > 0).length;
    const losers = cachedData.filter(c => c.change24h < 0).length;

    res.json({
      success: true,
      stats: {
        totalCoins: cachedData.length,
        totalMarketCap,
        gainers,
        losers,
        topGainer: cachedData.reduce((max, coin) => 
          coin.change24h > max.change24h ? coin : max
        ),
        topLoser: cachedData.reduce((min, coin) => 
          coin.change24h < min.change24h ? coin : min
        )
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║     🚀 CRYPTO NEXUS SERVER RUNNING                   ║
║                                                       ║
║     Port: ${PORT}                                        ║
║     API: http://localhost:${PORT}/api/crypto            ║
║     Health: http://localhost:${PORT}/api/health         ║
║     Stats: http://localhost:${PORT}/api/stats           ║
║                                                       ║
║     Status: ✅ Ready to serve data!                   ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
  
  // Fetch initial data
  fetchTradingViewData()
    .then(coins => {
      cachedData = coins;
      lastFetchTime = Date.now();
      console.log(`✅ Initial data loaded: ${coins.length} coins`);
    })
    .catch(err => {
      console.error('❌ Failed to load initial data:', err.message);
    });
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\nSIGINT received, shutting down gracefully...');
  process.exit(0);
});