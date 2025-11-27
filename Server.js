const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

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
        {
            name: "BTCICT First Year",
            schedule: {
                "08:00-10:00": { Monday: "BTCICTDFITT4210", Tuesday: "---", Wednesday: "---", Thursday: "BTCICTDFITT4208", Friday: "BTCICTDFITT4207" },
                "10:05-12:05": { Monday: "---", Tuesday: "BTCICTDFITT4210", Wednesday: "BTCICTDFITT4209", Thursday: "---", Friday: "BTCICTDFITT4206" },
                "12:10-14:10": { Monday: "BTCICTDFITT4207", Tuesday: "BTCICTDFITT4208", Wednesday: "BTCICTDFITT4206", Thursday: "BTCICTDFITT4209", Friday: "---" },
                "14:15-16:15": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "BTCURP First Year",
            schedule: {
                "08:00-10:00": { Monday: "BTCURPUPT04212", Tuesday: "BTCURPUPT04212", Wednesday: "BTCURPUPT04211", Thursday: "---", Friday: "BTCURPUPT04208" },
                "10:05-12:05": { Monday: "---", Tuesday: "BTCURPUPT04210", Wednesday: "---", Thursday: "BTCURPUPT04208", Friday: "BTCURPUPT04207" },
                "12:10-14:10": { Monday: "BTCURPUPT04209", Tuesday: "---", Wednesday: "BTCURPUPT04209", Thursday: "BTCURPUPT04210", Friday: "---" },
                "14:15-16:15": { Monday: "BTCURPUPT04207", Tuesday: "BTCURPUPT04208", Wednesday: "---", Thursday: "---", Friday: "BTCURPUPT04212" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "BTCURPUPT04208", Thursday: "BTCURPUPT04212", Friday: "BTCURPUPT04211" }
            }
        },
        {
            name: "BTCRDP First Year",
            schedule: {
                "08:00-10:00": { Monday: "---", Tuesday: "BTCRDPDAT04202", Wednesday: "BTCDAM+BTCRDPRDP04202", Thursday: "---", Friday: "BTCRDPRDT04204" },
                "10:05-12:05": { Monday: "BTCRDPRDT04204", Tuesday: "BTCRDPRDT04203", Wednesday: "BTCRDPRDT04207", Thursday: "---", Friday: "---" },
                "12:10-14:10": { Monday: "BTCRDPRDT04206", Tuesday: "---", Wednesday: "---", Thursday: "BTCRDPRDT04203", Friday: "BTCRDPRDT04206" },
                "14:15-16:15": { Monday: "---", Tuesday: "BTCRDPRDT04201", Wednesday: "BTCRDPDAT04202", Thursday: "BTCDAM+BTCRDPRDP04202", Friday: "---" },
                "16:20-18:20": { Monday: "BTCRDPRDT04207", Tuesday: "BTCRDPRDT04205", Wednesday: "BTCRDPRDT04205", Thursday: "---", Friday: "BTCRDPRDT04201" }
            }
        },
        {
            name: "BTCCD First Year",
            schedule: {
                "08:00-10:00": { Monday: "BTCCDCOT04205", Tuesday: "BTCCDCOT04210", Wednesday: "BTCCDCOT04214", Thursday: "BTCCDCOT04207", Friday: "---" },
                "10:05-12:05": { Monday: "BTCCDCOT04208", Tuesday: "BTCCDCOT04208", Wednesday: "---", Thursday: "BTCCDCOT04214", Friday: "BTCCDCOT04210" },
                "12:10-14:10": { Monday: "---", Tuesday: "---", Wednesday: "BTCCDCOT04212", Thursday: "---", Friday: "BTCCDCOT04205" },
                "14:15-16:15": { Monday: "BTCCDCOT04202", Tuesday: "BTCCDCOT04202", Wednesday: "BTCCDCOT04207", Thursday: "BTCCDCOT04212", Friday: "---" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "TCDAM Second Year",
            schedule: {
                "08:00-10:00": { Monday: "TCDAMDPT05202", Tuesday: "TCDAMDAT05203", Wednesday: "TCDAMDAT05202", Thursday: "TCDAMDAT05201", Friday: "---" },
                "10:05-12:05": { Monday: "TCDAMDPT05204", Tuesday: "TCDAMDAT05204", Wednesday: "---", Thursday: "TCDAMDPT05204", Friday: "TCDAMDAT05205" },
                "12:10-14:10": { Monday: "---", Tuesday: "---", Wednesday: "TCDAMDAT05205", Thursday: "---", Friday: "TCDAMDPT05202" },
                "14:15-16:15": { Monday: "TCDAMDAT05203", Tuesday: "TCDAMDPT05203", Wednesday: "---", Thursday: "TCDAMDPT05201", Friday: "---" },
                "16:20-18:20": { Monday: "TCDAMDAT05201", Tuesday: "TCDAMDPT05201", Wednesday: "TCDAMDAT05204", Thursday: "TCDAMDAT05202", Friday: "TCDAMDPT05203" }
            }
        },
        {
            name: "TCICT Second Year",
            schedule: {
                "08:00-10:00": { Monday: "TCICTDFITT05208", Tuesday: "TCICTDFITT05210", Wednesday: "TCICTDFITT05207", Thursday: "TCICTDFITT05211", Friday: "---" },
                "10:05-12:05": { Monday: "---", Tuesday: "---", Wednesday: "TCICTDFITT05209", Thursday: "TCICTDFITT05208", Friday: "---" },
                "12:10-14:10": { Monday: "TCICTDFITT05211", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" },
                "14:15-16:15": { Monday: "TCICTDFITT05213", Tuesday: "TCICTDFITT05213", Wednesday: "TCICTDFITT05210", Thursday: "TCICTDFITT05207", Friday: "TCICTDFITT05209" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "TCDP Second Year",
            schedule: {
                "08:00-10:00": { Monday: "TCDPDPT05201", Tuesday: "---", Wednesday: "---", Thursday: "TCDPDPT05203", Friday: "---" },
                "10:05-12:05": { Monday: "TCDPDAT05204", Tuesday: "TCDPDPT05203", Wednesday: "TCDPDPT05202", Thursday: "TCDPDPT05202", Friday: "TCDPDPT05201" },
                "12:10-14:10": { Monday: "---", Tuesday: "TCDPDAT05206", Wednesday: "TCDPDPT05204", Thursday: "---", Friday: "---" },
                "14:15-16:15": { Monday: "TCDPDAT05201", Tuesday: "---", Wednesday: "---", Thursday: "TCDPDAT05201", Friday: "TCDPDPT05204" },
                "16:20-18:20": { Monday: "TCDPDAT05206", Tuesday: "TCDPDAT05204", Wednesday: "---", Thursday: "TCDPDPT05205", Friday: "TCDPDPT05205" }
            }
        },
        {
            name: "TCCD Second Year",
            schedule: {
                "08:00-10:00": { Monday: "TCCDCOT05205", Tuesday: "TCCDCOT05213", Wednesday: "---", Thursday: "TCCDCOT05213", Friday: "---" },
                "10:05-12:05": { Monday: "TCCDCOT05206", Tuesday: "TCCDCOT05205", Wednesday: "---", Thursday: "---", Friday: "TCCDCOT05203" },
                "12:10-14:10": { Monday: "---", Tuesday: "---", Wednesday: "TCCDCOT05211", Thursday: "TCCDCOT05211", Friday: "TCCDCOT05206" },
                "14:15-16:15": { Monday: "TCCDCOT05208", Tuesday: "TCCDCOT05208", Wednesday: "---", Thursday: "TCCDCOT05203", Friday: "---" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "ODCD Third Year",
            schedule: {
                "08:00-10:00": { Monday: "---", Tuesday: "ODCDCOT06211", Wednesday: "ODCDCOT06212", Thursday: "ODCDCOT06208", Friday: "ODCDCOT06209" },
                "10:05-12:05": { Monday: "---", Tuesday: "ODCDCOT06210", Wednesday: "ODCDCOT06208", Thursday: "---", Friday: "---" },
                "12:10-14:10": { Monday: "ODCDCOT06212", Tuesday: "---", Wednesday: "---", Thursday: "ODCDCOT06209", Friday: "---" },
                "14:15-16:15": { Monday: "ODCDCOT06211", Tuesday: "---", Wednesday: "---", Thursday: "ODCDCOT06210", Friday: "---" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
        {
            name: "ODDAM Third Year",
            schedule: {
                "08:00-10:00": { Monday: "ODDAMDAT06202", Tuesday: "ODDAMDAT06206", Wednesday: "ODDAMDAT06203", Thursday: "ODDAMDAT06201", Friday: "ODDAMDAT06201" },
                "10:05-12:05": { Monday: "ODDAMDAT06206", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "ODDAMDAT06205" },
                "12:10-14:10": { Monday: "---", Tuesday: "ODDAMDAT06204", Wednesday: "---", Thursday: "ODDAMDAT06205", Friday: "---" },
                "14:15-16:15": { Monday: "ODDAMDAT06203", Tuesday: "---", Wednesday: "---", Thursday: "ODDAMDAT06202", Friday: "ODDAMDAT06204" },
                "16:20-18:20": { Monday: "---", Tuesday: "---", Wednesday: "---", Thursday: "---", Friday: "---" }
            }
        },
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