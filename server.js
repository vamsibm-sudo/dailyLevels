const express = require('express');
const compression = require('compression');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Trading Notes API
const dataDir = path.join(__dirname, 'data');
const notesFilePath = path.join(dataDir, 'trading-notes.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// GET trading notes
app.get('/api/trading-notes', (req, res) => {
    try {
        if (fs.existsSync(notesFilePath)) {
            const data = JSON.parse(fs.readFileSync(notesFilePath, 'utf8'));
            res.json(data);
        } else {
            res.json({ notes: null, timestamp: null });
        }
    } catch (err) {
        console.error('Error reading trading notes:', err);
        res.json({ notes: null, timestamp: null });
    }
});

// POST trading notes
app.post('/api/trading-notes', (req, res) => {
    try {
        const { notes } = req.body;
        
        if (!notes) {
            return res.status(400).json({ error: 'Notes are required' });
        }

        const data = {
            notes: notes.trim(),
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })
        };

        fs.writeFileSync(notesFilePath, JSON.stringify(data, null, 2));
        res.json({ success: true, message: 'Notes saved successfully' });
        console.log('✅ Trading notes updated at', data.timestamp);
    } catch (err) {
        console.error('Error saving trading notes:', err);
        res.status(500).json({ error: 'Failed to save notes' });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve specific pages
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/admin-input.html'));
});

app.get('/levels', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/levels.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/trading-dashboard.html'));
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Daily Trading Levels running on http://localhost:${PORT}`);
});
