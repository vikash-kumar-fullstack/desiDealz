# DesiDealz

DesiDealz is a full-stack product marketplace application built with Node.js, Express, MongoDB, and server-rendered EJS views.

## Features visible in the application routes and models

- Product browsing and product detail pages
- Product creation, editing, and deletion with owner checks
- Local username/password authentication using Passport and passport-local-mongoose
- Session persistence with MongoDB-backed sessions
- Product image uploads through Cloudinary
- Product reviews with ratings and comments
- Cart operations and checkout routes
- Razorpay order creation and payment-signature verification
- Category routes and policy pages

## Technology

- Node.js and Express 5
- MongoDB and Mongoose
- EJS and ejs-mate
- Passport, express-session, connect-mongo
- Joi validation
- Cloudinary and Multer
- Razorpay

## Run locally

Use Node.js 22.13.1 (as specified in package.json).

```bash
git clone https://github.com/vikash-kumar-fullstack/desiDealz.git
cd desiDealz
npm install
node app.js
```

The application listens on port 3000.

## Environment configuration

Create a local `.env` file. Do not commit credentials.

```env
ATLAS_URL=
SECRET=
CLOUD_NAME=
CLOUD_API_KEY=
CLOUD_API_SECRET=
RAZORPAY_KEY_ID=
RAZORPAY_SECRET=
```

## Main structure

- `app.js` — Express application setup, middleware, sessions, Passport and route mounting
- `routes/` — product, review, user, payment, cart, purchase and category routes
- `controllers/` — request handlers
- `models/` — Mongoose models
- `views/` — EJS templates
- `public/` — static assets
- `utils/` — async wrapper and error utilities

## Notes

This repository currently has no automated test suite configured; the package test script is a placeholder. Payment integration and security-sensitive flows should be tested in a sandbox before production use. In particular, payment amounts should be validated and derived from trusted server-side product/cart data rather than accepted directly from client input.

## Author

Vikash Kumar — [GitHub](https://github.com/vikash-kumar-fullstack) · [LinkedIn](https://www.linkedin.com/in/vikash-kumar-fullstack/)
