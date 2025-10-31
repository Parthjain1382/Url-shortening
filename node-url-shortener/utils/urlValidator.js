const { URL } = require('url');

/**
 * Validates if a string is a valid URL
 * @param {string} urlString - The URL string to validate
 * @returns {boolean} - True if valid URL, false otherwise
 */
const isValidUrl = (urlString) => {
    try {
        const url = new URL(urlString);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
};

/**
 * Normalizes URL by adding protocol if missing
 * @param {string} urlString - The URL string to normalize
 * @returns {string} - Normalized URL with protocol
 */
const normalizeUrl = (urlString) => {
    if (!urlString) return null;
    
    urlString = urlString.trim();
    
    // If no protocol, add https://
    if (!urlString.match(/^https?:\/\//i)) {
        urlString = 'https://' + urlString;
    }
    
    return urlString;
};

module.exports = {
    isValidUrl,
    normalizeUrl
};
