
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3020;

app.get('/', (req, res) => {
    res.send('Application Deployed Successfully');
});

app.get('/status', (req, res) => {
    res.json({
        status:      'running',
        environment: process.env.NODE_ENV || 'production'
    });
});


app.listen(PORT, () => {
    console.log(`✅ PS2 App running at http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV || 'production'}`);
});





// // ============================================================
// // Practical 10 — PS2: Basic Express.js Deployment App
// // Routes: GET /  |  GET /status
// // Port: from env variable PORT or 3020
// // ============================================================

// const express = require('express');
// const app = express();

// // Read port from environment variable (important for cloud hosting)
// const PORT = process.env.PORT || 3020;

// // ─────────────────────────────────────────────
// // ROUTE 1: GET /
// // Returns a simple confirmation message
// // ─────────────────────────────────────────────
// app.get('/', (req, res) => {
//     res.send('Application Deployed Successfully');
// });

// // ─────────────────────────────────────────────
// // ROUTE 2: GET /status
// // Returns JSON with current status and env name
// // ─────────────────────────────────────────────
// app.get('/status', (req, res) => {
//     res.json({
//         status:      'running',
//         environment: process.env.NODE_ENV || 'production'
//     });
// });

// // ─────────────────────────────────────────────
// // START SERVER
// // ─────────────────────────────────────────────
// app.listen(PORT, () => {
//     console.log(`✅ PS2 App running at http://localhost:${PORT}`);
//     console.log(`   Environment: ${process.env.NODE_ENV || 'production'}`);
// });
