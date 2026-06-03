# TradieFlow Assistant

A simplified static prototype for an AI admin assistant for tradespeople.

The demo shows how a virtual assistant could help a small trade business:

- Capture a new customer job request
- Generate a suggested quote
- Draft a customer reply
- Queue quote follow-ups
- Surface overdue payments and payment nudges

This is a client demonstration prototype only. It has no backend, login, API calls, CRM connector, accounting connector, payment connector, or AI service integration.

## Run Locally

```bash
npm install
npm start
```

Then open:

```text
http://127.0.0.1:8741
```

## Static Hosting

The app can be hosted as static files. For Netlify, publish the project root with no build command.

## Files

- `index.html` - app structure
- `styles.css` - responsive UI styling
- `app.js` - simulated assistant workflow
- `server.js` - tiny local static server
