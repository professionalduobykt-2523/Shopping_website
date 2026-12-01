# ShopNova — Full-stack E-Commerce Website

A responsive e-commerce starter built with **HTML5, CSS3, vanilla JavaScript, Node.js, Express.js and MongoDB**.

## Features
- Responsive storefront and product catalogue
- Product search, category filtering and price sorting
- Persistent shopping cart (browser localStorage)
- User registration/login (bcrypt password hashing + JWT)
- Checkout and order creation stored in MongoDB
- REST API for products, authentication and orders
- Demo product seeding endpoint

## Requirements
- Node.js 18+ (LTS recommended)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Installation
1. Extract the project ZIP and open the `shopnova` folder in VS Code.
2. Open a terminal in that folder and install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file by copying `.env.example` to `.env`.
   - Windows PowerShell: `Copy-Item .env.example .env`
   - macOS/Linux: `cp .env.example .env`
4. Edit `.env` and set your MongoDB connection string and a long random JWT secret.
5. Start MongoDB locally, or use your MongoDB Atlas URI in `MONGODB_URI`.
6. Start the development server:

   ```bash
   npm run dev
   ```

   Or run production mode with `npm start`.
7. Open **http://localhost:5000** in your browser.
8. Add demo products by opening **http://localhost:5000/api/products/seed** once. Refresh the storefront.

## Dependencies
### Runtime
- `express` — web server and REST API
- `mongoose` — MongoDB object modelling
- `dotenv` — environment variables
- `cors` — cross-origin request support
- `bcryptjs` — password hashing
- `jsonwebtoken` — login tokens

### Development
- `nodemon` — automatically restarts the server during development

All packages are installed with `npm install` using `package.json`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server health check |
| GET | `/api/products` | List products; supports `search`, `category`, `sort` query parameters |
| GET | `/api/products/seed` | Insert demo products if collection is empty |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| POST | `/api/orders` | Place an order (Bearer token required) |
| GET | `/api/orders/mine` | Get the logged-in user's orders (Bearer token required) |

## Notes before production
This is a learning/demo starter, not a production-ready commerce platform. Add payment gateway integration (e.g. Razorpay/Stripe), server-side payment verification, admin authorization and product management, rate limiting, request validation, email notifications, inventory reservation/atomic stock updates, HTTPS, secure cookie-based sessions and production logging before going live. The demo checkout records an order but does **not** charge a payment method. Product images are loaded from Unsplash and need an internet connection.
