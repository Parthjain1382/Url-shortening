# Twilio URL Shortener

URL shortening service using Twilio's built-in SMS URL shortening feature.

## Overview

This service uses Twilio's automatic URL shortening when sending SMS messages. Twilio automatically shortens URLs in SMS messages using their `twil.io` domain.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_MESSAGING_SERVICE_SID=your_messaging_service_sid
TWILIO_FROM_NUMBER=+1234567890  # Optional if using Messaging Service
PORT=3001
```

3. Start the server:
```bash
npm start
```

## API Endpoints

### Send SMS with URL Shortening
**POST** `/api/send-sms`

Request body:
```json
{
  "to": "+1234567890",
  "message": "Check this out:",
  "url": "https://very-long-url.com/path"
}
```

Response:
```json
{
  "success": true,
  "message": "SMS sent successfully",
  "messageSid": "SMxxxxx",
  "status": "queued",
  "body": "Check this out: twil.io/xxxxx"
}
```

## How It Works

1. You send a POST request with a long URL
2. Twilio automatically detects URLs in the message
3. Twilio shortens them using `twil.io` domain
4. Recipient receives SMS with shortened URL
5. Clicking the shortened URL redirects to original URL

## Features

- ✅ Automatic URL shortening via Twilio
- ✅ No database required
- ✅ Built-in analytics through Twilio dashboard
- ✅ SMS optimized
- ✅ Simple API

## Requirements

- Twilio account
- Twilio Account SID and Auth Token
- Messaging Service SID (recommended) or Phone Number

