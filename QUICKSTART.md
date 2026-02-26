# 🚀 Quick Start Guide - Crypto Nexus App

## Prerequisites
- Node.js (v14 or higher) - Download from https://nodejs.org/
- npm (comes with Node.js)

## ⚠️ IMPORTANT: You Need to Run TWO Servers!

This app has:
1. **Backend Server** (Node.js) - Handles API requests
2. **Frontend App** (React) - User interface

Both must be running at the same time!

## Installation Steps

### Step 1: Extract the Project
Extract the `crypto-screener-app` folder to your desired location.

### Step 2: Install Backend Dependencies

Open Terminal/Command Prompt and navigate to the server folder:
```bash
cd crypto-screener-app/server
npm install
```
Wait for installation to complete (1-2 minutes).

### Step 3: Install Frontend Dependencies

Go back to the main folder:
```bash
cd ..
npm install
```
Wait for installation to complete (1-2 minutes).

## Running the App

### Method 1: Two Terminal Windows (Recommended)

**Terminal 1 - Start Backend:**
```bash
cd crypto-screener-app/server
npm start
```

You should see:
```
🚀 CRYPTO NEXUS SERVER RUNNING
Port: 5000
Status: ✅ Ready to serve data!
```

**Terminal 2 - Start Frontend:**
```bash
cd crypto-screener-app
npm start
```

The app will automatically open in your browser at:
```
http://localhost:3000
```

### Method 2: Quick Commands

**Windows (PowerShell):**
```powershell
# Terminal 1
cd crypto-screener-app\server; npm start

# Terminal 2
cd crypto-screener-app; npm start
```

**Mac/Linux:**
```bash
# Terminal 1
cd crypto-screener-app/server && npm start

# Terminal 2
cd crypto-screener-app && npm start
```

## ✅ Success Checklist

- [ ] Backend server running on http://localhost:5000
- [ ] Frontend app running on http://localhost:3000
- [ ] Browser opens automatically
- [ ] You see cryptocurrency data loading

## 🎯 What You'll See

- **Real-time cryptocurrency prices** from TradingView
- **Live updates** every 30 seconds
- **Sortable columns** - click any header to sort
- **Search functionality** - find any coin instantly
- **Market statistics** - total market cap, gainers, losers
- **Technical ratings** - buy/sell signals for each coin

## 🛠️ Troubleshooting

### Backend server won't start (Port 5000 in use)

**Windows:**
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

**Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### Frontend won't start (Port 3000 in use)
The app will ask: "Would you like to run the app on another port?"
- Type `Y` and press Enter
- It will use port 3001 instead

### "Cannot connect to server" error
Make sure:
1. Backend server is running (Terminal 1)
2. You see the success message from the server
3. Server is on port 5000

### npm install fails
Make sure Node.js is installed:
```bash
node --version
npm --version
```

If these commands don't work:
- Download and install Node.js from https://nodejs.org/
- Restart your terminal after installation

### Data not loading
1. Check backend terminal for errors
2. Wait 30 seconds for the first data fetch
3. Check browser console (F12) for errors
4. Make sure you have internet connection

## 🔄 Stopping the App

To stop the servers:
1. Go to each terminal window
2. Press `Ctrl + C` (or `Cmd + C` on Mac)
3. Type `Y` if asked to confirm

## 📦 Build for Production

To create a production build:
```bash
npm run build
```

This creates a `build` folder with optimized files.

## 🎨 Customization

All styling is in `src/App.css` - feel free to modify colors, fonts, or animations!

The main app logic is in `src/App.js` - you can adjust the update frequency, number of coins shown, or add new features.

Backend server settings are in `server/server.js` - modify cache duration, port, etc.

## 📚 Additional Documentation

- See `README.md` for detailed documentation
- See `server/README.md` for backend API documentation

## 💡 Tips

- Keep both terminals open while using the app
- Backend caches data for 30 seconds to reduce API calls
- The app auto-refreshes every 30 seconds
- You can search for any coin by name or symbol

## 📧 Need Help?

If you encounter issues:
1. Check both terminal windows for error messages
2. Make sure both servers are running
3. Try restarting both servers
4. Check the README.md for more troubleshooting tips

---

**Enjoy exploring the crypto markets! 🚀💎**
