const express = require('express');
const router = express.Router();
const { createShortUrl, redirectToUrl, getUrlStats, getAllUrls } = require('../controllers/urlController');

// Create short URL
router.post('/shorten', createShortUrl);

// Get URL statistics
router.get('/stats/:shortCode', getUrlStats);

// Redirect route (should be last to catch short codes)
router.get('/:shortCode', redirectToUrl);

module.exports = router;
