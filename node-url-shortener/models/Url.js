const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: true,
        trim: true
    },
    shortCode: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    shortUrl: {
        type: String,
        required: true
    },
    clicks: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 90 // Optional: auto-delete after 90 days (requires TTL index)
    },
    expiresAt: {
        type: Date,
        default: null // Optional: custom expiration date
    }
}, {
    timestamps: true
});

// Index for faster lookups
urlSchema.index({ shortCode: 1 });
urlSchema.index({ createdAt: 1 });

module.exports = mongoose.model('Url', urlSchema);
