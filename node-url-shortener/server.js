const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');
const { connections } = require('mongoose');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'URL Shortener API is running' });
});

// Routes
app.use('/api', require('./routes/urlRoutes'));

