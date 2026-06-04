# CampusMart - MERN Ecommerce Application

A full-stack ecommerce application built with MERN stack (MongoDB, Express, React, Node.js) with comprehensive ecommerce features.

## Features

### User Features

- **User Authentication**: Registration, login, and JWT-based authentication
- **Product Catalog**: Browse products by category with filtering
- **Product Details**: View detailed product information, ratings, and reviews
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Place orders with shipping address
- **Order Management**: View order history and status tracking
- **User Profile**: Manage personal information and addresses
- **Reviews & Ratings**: Add and view product reviews

### Admin Features

- **Admin Dashboard**: Overview of users, products, and orders
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and update order status
- **User Management**: Manage user accounts and roles
- **Admin Panel**: Access restricted to admin users only

### Payment Features

- **Stripe Integration**: Secure payment processing
- **Multiple Payment Methods**: Credit card, debit card, UPI, digital wallet
- **Payment Status Tracking**: Monitor payment completion

### Additional Features

- **Product Discounts**: Apply discounts to products
- **Stock Management**: Track product availability
- **Order Tracking**: Tracking numbers and estimated delivery
- **Responsive Design**: Mobile-friendly interface
- **Error Handling**: Comprehensive error messages

## Project Structure

```
campusmart/
├── server/                 # Backend (Node.js + Express)
│   ├── config/            # Database configuration
│   ├── controllers/        # Request handlers
│   ├── middleware/         # Auth and error handling
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── server.js          # Main server file
│   └── package.json
│
├── client/                 # Frontend (React)
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── redux/         # Redux store and slices
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   └── package.json
│
└── README.md
```

## Tech Stack

### Backend

- **Node.js & Express**: Server framework
- **MongoDB & Mongoose**: Database and ODM
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Stripe**: Payment processing
- **Cors**: Cross-origin resource sharing

### Frontend

- **React 18**: UI library
- **Redux Toolkit**: State management
- **React Router**: Navigation
- **Axios**: HTTP client
- **React Icons**: Icon library
- **React Toastify**: Notifications
- **Stripe Elements**: Payment UI

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Stripe account (for payment processing)

### Backend Setup

1. Navigate to the server directory:

```bash
cd server
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campusmart
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
STRIPE_API_KEY=your_stripe_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NODE_ENV=development
```

4. Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The app will open at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/users/register` - Register new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (auth required)
- `PUT /api/users/profile` - Update user profile (auth required)
- `GET /api/users/all` - Get all users (admin only)

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category
- `POST /api/products` - Create product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)

### Cart

- `GET /api/cart` - Get user's cart (auth required)
- `POST /api/cart/add` - Add item to cart (auth required)
- `PUT /api/cart/update` - Update cart item (auth required)
- `DELETE /api/cart/remove/:productId` - Remove item from cart (auth required)
- `DELETE /api/cart/clear` - Clear cart (auth required)

### Orders

- `POST /api/orders` - Create order (auth required)
- `GET /api/orders/my-orders` - Get user's orders (auth required)
- `GET /api/orders/:id` - Get order by ID (auth required)
- `PUT /api/orders/:id` - Update order status (admin only)
- `GET /api/orders` - Get all orders (admin only)
- `POST /api/orders/payment` - Process payment (auth required)

### Reviews

- `POST /api/reviews` - Add review (auth required)
- `GET /api/reviews/product/:productId` - Get product reviews
- `GET /api/reviews/user/my-reviews` - Get user's reviews (auth required)
- `DELETE /api/reviews/:id` - Delete review (auth required)

## Key Database Models

### User

- Basic info: name, email, password
- Addresses: street, city, state, zipCode, country
- Role-based access: user/admin

### Product

- Basic details: name, description, price, discount
- Category, stock, rating
- Seller reference, reviews

### Cart

- User reference
- Array of items with product and quantity
- Automatic total calculation

### Order

- User and items reference
- Shipping address, status tracking
- Payment information

### Review

- Product and user reference
- Rating, title, comment
- Helpful counter

## Usage

1. **Register/Login**: Create an account or login
2. **Browse Products**: Explore products by category or search
3. **Add to Cart**: Click "Add to Cart" on any product
4. **View Cart**: Go to cart to review items
5. **Checkout**: Proceed to checkout and enter shipping address
6. **Payment**: Complete payment using Stripe
7. **Orders**: Track your orders in the Orders section
8. **Profile**: Manage your personal information

## Environment Variables

### Backend (.env)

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

## Future Enhancements

- [ ] Email notifications
- [ ] Product image uploads to Cloudinary
- [ ] Advanced search and filtering
- [ ] Product recommendations
- [ ] Wishlist feature
- [ ] Coupon/Promo codes
- [ ] Seller dashboard
- [ ] Product inventory management
- [ ] Analytics and reporting
- [ ] Chat support system

## License

MIT License

## Support

For support, email support@campusmart.com or create an issue in the repository.

---

Built with ❤️ using MERN Stack
