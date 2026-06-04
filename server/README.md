# Server README

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the server directory with the following variables:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campusmart
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
STRIPE_API_KEY=your_stripe_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NODE_ENV=development
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

3. Start the server:

```bash
npm run dev
```

The server will run on http://localhost:5000

## API Documentation

All API endpoints are prefixed with `/api`

### Routes

- `/users` - User authentication and profile
- `/products` - Product management
- `/cart` - Shopping cart operations
- `/orders` - Order management
- `/reviews` - Product reviews

See the main README.md for complete API documentation.
