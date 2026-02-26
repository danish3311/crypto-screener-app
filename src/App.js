import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Search, Zap, DollarSign, Activity } from 'lucide-react';
import './App.css';

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rank');
  const [sortOrder, setSortOrder] = useState('asc');
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    fetchCryptoData();
    const interval = setInterval(() => {
      fetchCryptoData();
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchCryptoData = async () => {
    try {
      // Fetch from Node.js backend instead of TradingView directly
      const response = await fetch('http://localhost:5000/api/crypto');

      if (!response.ok) {
        throw new Error('Failed to fetch data from server');
      }

      const result = await response.json();
      
      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch data');
      }

      setCoins(result.data);
      setLoading(false);
      setError(null);
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      setError(error.message);
      setLoading(false);
    }
  };

  const filteredCoins = coins.filter(coin => {
    if (!coin.ticker) return false;
    
    let searchString = '';
    
    // If we have a symbol field, use it
    if (coin.symbol) {
      searchString = String(coin.symbol);
    }
    // If ticker is a string
    else if (typeof coin.ticker === 'string') {
      searchString = coin.ticker;
    }
    // If ticker is an object, try to extract searchable text
    else if (typeof coin.ticker === 'object' && coin.ticker !== null) {
      searchString = coin.ticker.symbol || coin.ticker.s || coin.ticker.name || '';
    }
    
    return searchString.toLowerCase().includes(searchTerm.toLowerCase());
  });

  console.log('Total coins:', coins.length);
  console.log('Filtered coins:', filteredCoins.length);
  console.log('Search term:', searchTerm);
  if (coins.length > 0) {
    console.log('Sample coin:', coins[0]);
    console.log('Sample coin ticker type:', typeof coins[0].ticker);
    console.log('Sample coin ticker value:', coins[0].ticker);
    if (typeof coins[0].ticker === 'object') {
      console.log('Ticker object keys:', Object.keys(coins[0].ticker));
      console.log('Ticker object:', JSON.stringify(coins[0].ticker, null, 2));
    }
  }

  const sortedCoins = [...filteredCoins].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    
    // Handle null or undefined values
    if (aVal === null || aVal === undefined) aVal = 0;
    if (bVal === null || bVal === undefined) bVal = 0;
    
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });

  const formatNumber = (num) => {
    if (!num) return 'N/A';
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPrice = (price) => {
    if (!price) return 'N/A';
    if (price >= 1) return `$${price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    if (price >= 0.01) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(8)}`;
  };

  const getTechRatingClass = (rating) => {
    if (!rating) return 'rating-neutral';
    if (rating >= 0.5) return 'rating-strong-buy';
    if (rating >= 0.1) return 'rating-buy';
    if (rating >= -0.1) return 'rating-neutral';
    if (rating >= -0.5) return 'rating-sell';
    return 'rating-strong-sell';
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const totalMarketCap = coins.reduce((acc, coin) => acc + (coin.marketCap || 0), 0);
  const gainers = coins.filter(c => c.change24h && c.change24h > 0).length;
  const losers = coins.filter(c => c.change24h && c.change24h < 0).length;

  return (
    <div className="app">
      <div className="grid-pattern" />

      <div className="container">
        {/* Header */}
        <div className="header slide-down">
          <div className="header-title">
            <Zap className="header-icon pulse-glow" size={48} />
            <h1 className="glow-text main-title">CRYPTO NEXUS</h1>
          </div>
          <p className="header-subtitle">REAL-TIME TRADINGVIEW DATA</p>
          <p className="header-update">
            Last updated: {lastUpdate.toLocaleTimeString()}
          </p>
        </div>

        {/* Stats Overview */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-header">
              <DollarSign className="stat-icon" size={24} />
              <span className="stat-label">Total Market Cap</span>
            </div>
            <div className="stat-value">{formatNumber(totalMarketCap)}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <Activity className="stat-icon" size={24} />
              <span className="stat-label">Coins Tracked</span>
            </div>
            <div className="stat-value">{coins.length}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <TrendingUp className="stat-icon green" size={24} />
              <span className="stat-label">Gainers (24h)</span>
            </div>
            <div className="stat-value">{gainers}</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-header">
              <TrendingDown className="stat-icon red" size={24} />
              <span className="stat-label">Losers (24h)</span>
            </div>
            <div className="stat-value">{losers}</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-container slide-down">
          <div className="search-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search cryptocurrencies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input neon-border"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-container">
            <div className="loader pulse-glow"></div>
            <p className="loading-text">LOADING MARKET DATA...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-container">
            <p className="error-text">⚠️ Error loading data: {error}</p>
            <p className="error-subtext">Please try again later...</p>
          </div>
        )}

        {/* Crypto Table */}
        {!loading && (
          <div className="table-container card-glow slide-down">
            <div className="table-wrapper">
              <table className="crypto-table">
                <thead>
                  <tr className="table-header">
                    <th className="sortable-header" onClick={() => handleSort('rank')}>
                      Rank {sortBy === 'rank' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th>Coin</th>
                    <th className="sortable-header text-right" onClick={() => handleSort('price')}>
                      Price {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="sortable-header text-right" onClick={() => handleSort('change24h')}>
                      24h % {sortBy === 'change24h' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="sortable-header text-right" onClick={() => handleSort('marketCap')}>
                      Market Cap {sortBy === 'marketCap' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="sortable-header text-right" onClick={() => handleSort('volume24h')}>
                      Volume (24h) {sortBy === 'volume24h' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="text-center">Tech Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCoins.map((coin, index) => (
                    <tr key={`coin-${coin.rank || index}`} className="coin-row">
                      <td className="rank-cell">#{coin.rank}</td>
                      <td>
                        <div className="coin-info">
                          <div>
                            <div className="coin-name">
                              {(() => {
                                // If we have a symbol field, use it
                                if (coin.symbol) return coin.symbol;
                                
                                // If ticker is a string, extract the symbol part
                                if (typeof coin.ticker === 'string') {
                                  return coin.ticker.split(':').pop() || coin.ticker;
                                }
                                
                                // If ticker is an object, try to extract symbol from it
                                if (typeof coin.ticker === 'object' && coin.ticker !== null) {
                                  return coin.ticker.symbol || coin.ticker.s || coin.ticker.name || 'Unknown';
                                }
                                
                                return 'Unknown';
                              })()}
                            </div>
                            <div className="coin-category">
                              {coin.categories || 'Crypto'}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="price-cell text-right">
                        {formatPrice(coin.price)}
                      </td>
                      <td className="text-right">
                        <div className={`change-cell ${(coin.change24h || 0) >= 0 ? 'positive-glow' : 'negative-glow'}`}>
                          {(coin.change24h || 0) >= 0 ? (
                            <TrendingUp size={16} />
                          ) : (
                            <TrendingDown size={16} />
                          )}
                          {Math.abs(coin.change24h || 0).toFixed(2)}%
                        </div>
                      </td>
                      <td className="market-cap-cell text-right">
                        {formatNumber(coin.marketCap)}
                      </td>
                      <td className="volume-cell text-right">
                        {formatNumber(coin.volume24h)}
                      </td>
                      <td className="text-center">
                        <span className={`tech-rating ${getTechRatingClass(coin.techRating)}`}>
                          {coin.techRatingText || 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="footer">
          <p>Data powered by TradingView Scanner API • Updates every 30 seconds</p>
        </div>
      </div>
    </div>
  );
}

export default App;