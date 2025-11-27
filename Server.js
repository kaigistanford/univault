const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { Pool } = require('pg'); // <-- ADDED: PostgreSQL client library

// --- DATABASE CONNECTION SETUP ---
const pool = new Pool({
    // Render automatically provides the connection string via the env variable
    connectionString: process.env.DATABASE_URL,
    // Required configuration for Render's hosted database access
    ssl: {
        rejectUnauthorized: false
    }
});

// Optional: Test connection on startup
pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        // This error will likely be logged on Render if the URL is wrong
        console.error('*** DATABASE CONNECTION FAILED! ***', err);
    } else {
        console.log('*** Database successfully connected! Time:', res.rows[0].now, '***');
    }
});
// ---------------------------------

const app = express();
// Render automatically provides the port, so we use process.env.PORT
// If not found, it defaults to 3000 (for local development)
const PORT = process.env.PORT || 3000; 

// Middleware
app.use(cors());
app.use(express.json());

// Serve the main application files from the 'public' directory
app.use(express.static('public'));

// Serve static files from data directories
app.use('/resources', express.static(path.join(__dirname, 'data/resources')));
app.use('/forms', express.static(path.join(__dirname, 'data/forms')));
app.use('/ads', express.static(path.join(__dirname, 'data/ads')));
app.use('/images', express.static(path.join(__dirname, 'data/images')));

// --- API ROUTES ---

// NEW: API endpoint to TEST DATABASE CONNECTION
app.get('/api/testdb', async (req, res) => {
    try {
        const result = await pool.query('SELECT current_database()');
        res.json({ 
            status: "Database connection successful!", 
            database: result.rows[0].current_database,
            message: "This confirms Render's app can talk to Render's Postgres DB."
        });
    } catch (err) {
        console.error('Error testing DB connection:', err);
        res.status(500).json({ error: 'Database connection test failed. Check logs for details.' });
    }
});

// API endpoint to get timetables data (Specific route)
// This MUST come BEFORE the generic '/api/:type' route.
app.get('/api/timetables', (req, res) => {
    const timetablesData = [
        {
            name: "BTCAF First Year",
            schedule: {
                "08:00-10:00": { Monday: "BTCAFDFAF04211", Tuesday: "BTCAFDFAF04207", Wednesday: "BTCAFDFAF04208", Thursday: "BTCAFDFAF04209", Friday: "BTCAFDFAF04211" },
                "10:05-12:05": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" },
                "12:10-14:10": { Monday: "---", Tuesday: "---", Wednesday: "BTCAFDFAFO4106", Thursday: "BTCAFDFAF04208", Friday: "BTCAFDFAFO4106" },
                "14:15-16:15": { Monday: "BTCAFDFAF04209", Tuesday: "BTCAFDFAF04210", Wednesday: "BTCAFDFAF04207", Thursday: "---", Friday: "BTCAFDFAF04210" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "BTCDAM First Year",
            schedule: {
                "08:00-10:00": { Monday: "BTCDAMDAT04204", Tuesday: "BTCDAMDAT04207", Wednesday: "BTCDAM+BTCRDPRDP04202", Thursday: "BTCDAMDAT04201", Friday: "BTCDAMDAT04202" },
                "10:05-12:05": { Monday: "---", Tuesday: "BTCDAMDAT04206", Wednesday: "---", Thursday: "BTCDAMDAT04203", Friday: "---" },
                "12:10-14:10": { Monday: "BTCDAMDAT04207", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" },
                "14:15-16:15": { Monday: "BTCDAMDAT04201", Tuesday: "BTCDAMDAT04204", Wednesday: "BTCDAMDAT04202", Thursday: "BTCDAM+BTCRDPRDP04202", Friday: "BTCDAMDAT04203" },
                "16:20-18:20": { Monday: "---", Tuesday: "BTCDAMDAT04205", Wednesday: "BTCDAMDAT04205", Thursday: "---", Friday: "BTCDAMDAT04206" }
            }
        },
        // ... (rest of your timetablesData)
        {
            name: "ODDP Third Year",
            schedule: {
                "08:00-10:00": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "ODDPDPT06203", Friday: "ODDPDAT06204" },
                "10:05-12:05": { Monday: "ODDPDPT06203", Tuesday: "---", Wednesday: "ODDPDAT06201", Thursday: "ODDPDPT06201", Friday: "ODDPDPT06203" },
                "12:10-14:10": { Monday: "---", Tuesday: "---", Wednesday: "ODDPDAT06204", Thursday: "---", Friday: "---" },
                "14:15-16:15": { Monday: "ODDPDPT06202", Tuesday: "ODDPDAT06202", Wednesday: "---", Thursday: "ODDPDAT06202", Friday: "ODDPDAT06203" },
                "16:20-18:20": { Monday: "ODDPDAT06201", Tuesday: "ODDPDPT06202", Wednesday: "ODDPDAT06203", Thursday: "---", Friday: "ODDPDPT06201" }
            }
        }
    ];
    
    res.json(timetablesData);
});

// API endpoint to get list of files in a directory (Generic route)
app.get('/api/:type', (req, res) => {
    const { type } = req.params;
    const validTypes = ['resources', 'forms', 'ads'];
    
    if (!validTypes.includes(type)) {
        return res.status(400).json({ error: 'Invalid type requested' });
    }
    
    const directoryPath = path.join(__dirname, 'data', type);
    
    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            console.error(`Error reading ${type} directory:`, err);
            return res.status(500).json({ error: 'Unable to read directory' });
        }
        
        // Filter out hidden files and create full URLs
        const fileData = files
            .filter(file => !file.startsWith('.'))
            .map(file => {
                const filePath = `/${type}/${file}`;
                return {
                    name: file,
                    url: filePath
                };
            });
        
        res.json(fileData);
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});