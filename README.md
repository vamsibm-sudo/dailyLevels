# Daily Trading Levels - SPX Analysis Dashboard

A dedicated application for managing and displaying daily SPX trading levels, key price points, and market analysis.

## 📁 Project Structure

```
DailyLevels/
├── public/
│   ├── index.html              (Redirects to dashboard)
│   ├── admin-input.html        (Admin submission form)
│   ├── levels.html             (Public view - shows displayed levels)
│   ├── trading-dashboard.html  (Landing page with navigation)
│   └── data/
│       └── (trading-notes.json created on first submission)
├── server.js                   (Express server - Port 4000)
├── package.json
└── README.md
```

## 🚀 Getting Started

### Installation

```bash
cd c:\Code\DailyLevels
npm install
```

### Running the Server

```bash
npm start
```

The server will start on **http://localhost:4000**

## 📋 Available Routes

| Route | Purpose | Access |
|-------|---------|--------|
| `/` | Landing page | Public |
| `/dashboard` | Main navigation hub | Public |
| `/admin` | Admin submission form | Admin |
| `/levels` | Public display of levels | Public |
| `/api/trading-notes` | GET current levels | API |
| `/api/trading-notes` | POST new levels | API |
| `/health` | Health check | API |

## 💻 How to Use

### For Admins (Submitting Data)

1. Navigate to **http://localhost:4000/admin**
2. Paste your raw trading analysis text
3. Click "Publish Levels"
4. Data is automatically:
   - Parsed and formatted
   - Saved to `data/trading-notes.json`
   - Displayed to users in real-time

#### Admin Features:
- Load template with example data
- Load last entry
- Preview before publishing
- Auto-save drafts locally

### For Users (Viewing Levels)

1. Navigate to **http://localhost:4000/levels**
2. View real-time trading levels
3. Click refresh to get latest data
4. Levels auto-format with:
   - Key level cards (Ceiling, Magnet, Flip)
   - Formatted tables
   - Professional styling

## 📊 Data Format

Users can submit raw text in any format. The system automatically:
- Extracts key levels (Ceiling, Magnet, Flip)
- Parses tables
- Creates clean, formatted sections
- Displays with professional styling

### Example Input:
```
GEX CEILING (call wall)    :  6,775  →  +76 pts above SPX
GEX FLIP (regime boundary) :  6,540  →  -159 pts below SPX
STRONGEST MAGNET (GEX+OI)  :  6,670  →  -29 pts below SPX

Level           Price     Distance    Notes
+2 ATR          6,847     +148 pts    Breakout extension
GEX Ceiling     6,775     +76 pts     Natural resistance
```

## 📁 Data Storage

Trading notes are stored in `data/trading-notes.json`:

```json
{
  "notes": "raw trading analysis text",
  "timestamp": "2026-03-16T15:30:00.000Z",
  "date": "March 16, 2026"
}
```

## 🎨 Features

✅ Real-time data updates  
✅ Smart text parsing  
✅ Professional formatting  
✅ Mobile responsive design  
✅ Auto-save drafts  
✅ Template loading  
✅ Last entry recall  
✅ Live preview  

## 🔧 Server Configuration

- **Port**: 4000 (can be changed via `PORT` env variable)
- **Framework**: Express.js
- **Middleware**: Compression, CORS, JSON parser
- **Static Files**: `/public`

## 📝 Environment Variables

```bash
PORT=4000  # Change server port (optional)
```

## 🤝 Integration

This is a standalone project separate from StockData (MicroCapClub).

- **DailyLevels**: Trading levels dashboard (Port 4000)
- **StockData**: Stock screener app (Port 3000)

## 📞 Support

For issues or questions about the trading levels system, check `server.js` and ensure the `data/` directory is writable.

---

**Created**: March 2026  
**Purpose**: Daily SPX trading analysis and level management
