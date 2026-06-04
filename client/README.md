# Client README

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

The app will open at http://localhost:3000

## Proxy Configuration

The client is configured to proxy API requests to the backend server running on http://localhost:5000. This is configured in `package.json`:

```json
"proxy": "http://localhost:5000"
```

## Redux Store Structure

- **auth**: User authentication state
- **products**: Product catalog state
- **cart**: Shopping cart state
- **orders**: Order management state

## Pages

- `/` - Home page with product listing
- `/product/:id` - Product detail page
- `/cart` - Shopping cart
- `/login` - User login
- `/register` - User registration
- `/profile` - User profile management
- `/checkout` - Order checkout
- `/orders` - Order history
- `/admin` - Admin dashboard (admin only)

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.
