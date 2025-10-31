const express = require('express');
const cors = require('cors');
require('dotenv').config();
const twilio = require('twilio');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Twilio client initialization
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;

if (!accountSid || !authToken) {
    console.error('Error: TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN must be set in environment variables');
    process.exit(1);
}

const client = twilio(accountSid, authToken);

// SMS sending with automatic URL shortening
app.post('/api/send-sms', async (req, res) => {
    try {
        const { to, message, url } = req.body;

        if (!to || !message) {
            return res.status(400).json({ error: 'Phone number and message are required' });
        }

        // Construct message with URL if provided
        let fullMessage = message;
        if (url) {
            fullMessage += ` ${url}`;
        }

        // Send SMS with automatic URL shortening enabled
        const sentMessage = await client.messages.create({
            to: to,
            from: process.env.TWILIO_FROM_NUMBER || undefined,
            messagingServiceSid: messagingServiceSid || undefined,
            body: fullMessage,
            shortenUrls: true  // Enable Twilio's automatic URL shortening
        });

        res.json({
            success: true,
            message: 'SMS sent successfully',
            messageSid: sentMessage.sid,
            status: sentMessage.status,
            to: sentMessage.to,
            body: sentMessage.body  // This will show the shortened URL
        });
    } catch (error) {
        console.error('Error sending SMS:', error);
        res.status(500).json({ 
            error: 'Failed to send SMS', 
            details: error.message 
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'Twilio URL Shortener API is running',
        service: 'twilio-url-shortener'
    });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Twilio URL Shortener server running on port ${PORT}`);
    console.log(`Twilio Account SID: ${accountSid ? 'Configured' : 'Missing'}`);
});

