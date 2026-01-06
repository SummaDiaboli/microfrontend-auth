const express = require('express');
const session = require('express-session');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 8080; // The BFF server runs on a different port than the dev server

// Middleware
app.use(express.json());
app.use(session({
    secret: 'a_very_strong_secret_for_the_bff_session',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // Should be true in production
        maxAge: 3600000, // 1 hour
    },
}));

// API Routes that the frontend calls
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        // 1. BFF calls the internal auth provider to get a JWT
        const response = await axios.post('http://localhost:3005/issue-token', { username, password });
        const { token } = response.data;

        // 2. BFF stores the JWT in the server-side session, NOT sent to the browser
        req.session.jwt = token;
        req.session.user = { username }; // Store user info if needed

        res.status(200).json({ message: 'Login successful' });
    } catch (error) {
        console.error("Login failed:", error.response ? error.response.data : error.message);
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.post('/api/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ message: 'Could not log out.' });
        }
        res.status(200).json({ message: 'Logout successful' });
    });
});

// An endpoint to check if the user is authenticated
app.get('/api/user', (req, res) => {
    if (req.session.user) {
        res.json(req.session.user);
    } else {
        res.status(401).json({ message: 'Not authenticated' });
    }
});

// Example of a protected API route on the BFF
app.get('/api/protected-data', (req, res) => {
    if (!req.session.jwt) {
        return res.status(401).json({ message: 'Not authenticated' });
    }
    // Here, the BFF would use the JWT from the session to call other internal microservices
    // For this example, we'll just return a success message.
    res.json({ data: 'This is super secret data, delivered securely by the BFF.', user: req.session.user.username });
});


// Serve the static frontend from the 'dist' folder
app.use(express.static(path.join(__dirname, 'dist')));
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});


app.listen(PORT, () => {
    console.log(`BFF Server listening on port ${PORT}`);
});
