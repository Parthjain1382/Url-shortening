# URL Shortener (Database-based)

A URL shortening service built with Node.js, Express, and MongoDB.

## Project Structure

```
node-url-shortener/
├── config/
│   └── database.js          # Database connection configuration
├── controllers/
│   └── urlController.js     # Business logic for URL operations
├── models/
│   └── Url.js               # MongoDB schema/model for URLs
├── routes/
│   └── urlRoutes.js         # API route definitions
├── utils/
│   └── urlValidator.js      # URL validation utilities
├── server.js                 # Main application entry point
├── package.json              # Dependencies and scripts
└── .env.example             # Environment variables template
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Update `.env` with your MongoDB connection string

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Create Short URL
**POST** `/api/shorten`
```json
{
  "originalUrl": "https://example.com/very/long/url",
  "customCode": "optional-custom-code",
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

### Redirect to Original URL
**GET** `/api/:shortCode`

### Get URL Statistics
**GET** `/api/stats/:shortCode`

## Features

- Generate short URLs with unique codes
- Custom short codes (optional)
- URL expiration support
- Click tracking
- Duplicate URL detection
- URL validation
