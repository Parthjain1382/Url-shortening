const Url = require('../models/Url');
const shortid = require('shortid');

// Helper function to generate short code
const generateShortCode = () => {
    return shortid.generate();
};

// Helper function to validate URL using regex
const isValidUrl = (string) => {
    if (!string || typeof string !== 'string') {
        return false;
    }
    
    const trimmed = string.trim();
    
    // Must start with http:// or https://
    if (!trimmed.match(/^https?:\/\//i)) {
        return false;
    }
    
    // Basic URL structure: protocol://domain or IP (with optional port, path, query, fragment)
    // Allows various characters in query strings and paths for complex URLs
    const urlRegex = /^https?:\/\/(?:[-\w.])+(?::\d+)?(?:\/[^\s]*)?$/i;
    
    return urlRegex.test(trimmed);
};

// Create short URL
const createShortUrl = async (req, res) => {
    try {
        const { originalUrl, customCode, expiresAt, urlshortening } = req.body;

        // Validate urlshortening flag
        if (!urlshortening || urlshortening !== true) {
            return res.status(400).json({ error: 'urlshortening: true is required' });
        }

        // Validate URL
        if (!originalUrl) {
            return res.status(400).json({ error: 'Original URL is required' });
        }

        if (!isValidUrl(originalUrl)) {
            return res.status(400).json({ error: 'Invalid URL format' });
        }

        // Check if URL already exists
        let url = await Url.findOne({ originalUrl });

        if (url) {
            return res.json({
                success: true,
                message: 'Short URL already exists',
                originalUrl: url.originalUrl,
                shortUrl: url.shortUrl,
                shortCode: url.shortCode,
                clicks: url.clicks
            });
        }

        // Generate or use custom short code
        let shortCode = customCode || generateShortCode();

        // Check if custom code already exists
        if (customCode) {
            const existingUrl = await Url.findOne({ shortCode });
            if (existingUrl) {
                return res.status(400).json({ error: 'Custom code already exists' });
            }
        }

        // Generate short URL from environment variable
        if (!process.env.BASE_URL) {
            return res.status(500).json({ error: 'BASE_URL is not configured in environment variables' });
        }
        const baseUrl = process.env.BASE_URL;
        const shortUrl = `${baseUrl}/api/${shortCode}`;

        // Create URL document
        url = await Url.create({
            originalUrl,
            shortCode,
            shortUrl,
            expiresAt: expiresAt ? new Date(expiresAt) : null
        });
        
        console.log(`Created URL in database - shortCode: ${url.shortCode}, originalUrl: ${url.originalUrl}`);

        res.status(201).json({
            success: true,
            message: 'Short URL created successfully',
            originalUrl: url.originalUrl,
            shortUrl: url.shortUrl,
            shortCode: url.shortCode,
            clicks: url.clicks,
            createdAt: url.createdAt
        });
    } catch (error) {
        console.error('Error creating short URL:', error);
        res.status(500).json({ error: 'Server error while creating short URL' });
    }
};

// Redirect to original URL
const redirectToUrl = async (req, res) => {
    try {
        const { shortCode } = req.params;
        
        console.log(`Looking up short code: ${shortCode}`);

        const url = await Url.findOne({ shortCode });
        
        console.log(`Database query result:`, url ? `Found URL: ${url.originalUrl}` : 'Not found');

        if (!url) {
            // Try to find any URLs in database for debugging
            const allUrls = await Url.find({}).limit(5);
            console.log('Sample URLs in database:', allUrls.map(u => ({ shortCode: u.shortCode, originalUrl: u.originalUrl })));
            return res.status(404).json({ error: 'URL not found', searchedCode: shortCode });
        }

        // Check if URL has expired
        if (url.expiresAt && new Date() > url.expiresAt) {
            return res.status(410).json({ error: 'URL has expired' });
        }

        // Increment click counter
        url.clicks += 1;
        await url.save();

        // Lookup completed - redirect to the original (actual) URL
        console.log(`Redirecting short code ${shortCode} to original URL: ${url.originalUrl}`);
        res.redirect(url.originalUrl);
    } catch (error) {
        console.error('Error redirecting:', error);
        res.status(500).json({ error: 'Server error while redirecting' });
    }
};

// Get URL statistics
const getUrlStats = async (req, res) => {
    try {
        const { shortCode } = req.params;

        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({ error: 'URL not found' });
        }

        res.json({
            originalUrl: url.originalUrl,
            shortUrl: url.shortUrl,
            shortCode: url.shortCode,
            clicks: url.clicks,
            createdAt: url.createdAt,
            expiresAt: url.expiresAt
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Server error while fetching stats' });
    }
};


module.exports = {
    createShortUrl,
    redirectToUrl,
    getUrlStats,
};
