# Medical Shop - Professional Healthcare E-Commerce Platform

A fullstack MERN (MongoDB, Express, React, Node.js) e-commerce application specialized in medical supplies and healthcare products.

## 🏥 Overview

Medical Shop is a comprehensive e-commerce platform designed for purchasing medical supplies and healthcare products. The application features a clean, trustworthy design inspired by medical/healthcare aesthetics with a focus on user experience and professional presentation.

## ✨ Features

### Frontend
- **Modern React UI** with responsive design (mobile, tablet, desktop)
- **Professional Medical Theme** with healthcare-inspired color palette (blue, green, white)
- **Product Catalog** with real medical product images and descriptions
- **Advanced Product Details** with ratings, reviews, and stock status
- **Shopping Cart** with real-time updates and quantity management
- **Secure Checkout** with PayPal integration
- **Order Management** with order history and tracking
- **User Authentication** with JWT tokens
- **Loading States** and error handling throughout
- **Smooth Animations** and transitions

### Backend
- **RESTful API** built with Express.js
- **MongoDB Database** with Mongoose ODM
- **JWT Authentication** for secure user sessions
- **Order Processing** with payment integration
- **Product Management** with inventory tracking

## 🛠️ Tech Stack

### Frontend
- React 18
- Redux for state management
- React Router for navigation
- Tailwind CSS for styling
- Headless UI components
- PayPal React SDK
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing

## 📦 Medical Products

The platform features a comprehensive catalog of medical supplies including:
- Disposable Surgical Face Masks
- Nitrile Medical Gloves
- Digital Infrared Thermometers
- Pulse Oximeters
- Isopropyl Alcohol
- Sterile Disposable Syringes
- Digital Blood Pressure Monitors
- First Aid Kits
- Hand Sanitizer
- Compression Bandages
- Sterile Gauze Pads
- Medical Stethoscopes
- Adhesive Bandages
- Heating Pads
- Cotton Applicators
- Medical Scissors

All products feature:
- High-quality professional images from Unsplash
- Detailed descriptions with specifications
- Accurate pricing
- Real-time stock availability
- Customer ratings and reviews

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd medical-shop
```

2. **Install Backend Dependencies**
```bash
cd api
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../client
npm install
```

4. **Environment Variables**

Backend - Copy the example file and configure:
```bash
cd api
cp .env.example .env
```

Then edit `api/.env` with your credentials:
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_jwt_secret_key_here
PAYPAL_CLIENT_ID=your_paypal_client_id_here
```

Frontend - Copy the example file:
```bash
cd client
cp .env.example .env
```

5. **Seed the Database**

Start the backend server first, then seed the database using the API endpoint:

```bash
# Terminal 1 - Start backend
cd api
npm start
```

```bash
# Terminal 2 - Seed products
curl http://localhost:3000/api/seed/products

# Seed users (optional)
curl -X POST http://localhost:3000/api/seed/users
```

Or visit in your browser:
- Products: http://localhost:3000/api/seed/products
- Users: http://localhost:3000/api/seed/users

6. **Run the Application**

Backend:
```bash
cd api
npm start
```

Frontend:
```bash
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

## 🎨 Design System

### Color Palette
- **Primary Blue**: #0066cc (Medical trust and professionalism)
- **Secondary Green**: #00a86b (Health and wellness)
- **Accent Blue**: #4a90e2 (Interactive elements)
- **Background**: #f8fafb (Clean, hospital-like)
- **Text**: #2c3e50 (Readable and professional)

### Typography
- System fonts for optimal performance and readability
- Clear hierarchy with appropriate font weights
- Accessible font sizes

### Components
- Rounded corners for modern feel
- Subtle shadows for depth
- Smooth transitions and hover effects
- Consistent spacing and padding

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 Authentication

- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes for authenticated users
- Persistent login with Redux Persist

## 💳 Payment Integration

- PayPal payment gateway integration
- Secure payment processing
- Order confirmation and tracking
- Payment status updates

## 📊 State Management

- Redux for global state
- Redux Thunk for async actions
- Redux Persist for state persistence
- Organized reducers and actions

## 🔄 API Endpoints

### Database Seeding
- `GET /api/seed/products` - Seed products into database
- `POST /api/seed/users` - Seed users into database

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Users
- `POST /api/users/login` - User login
- `POST /api/users/register` - User registration

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/payment` - Update payment status

## 🧪 Testing

The application includes:
- Error boundary handling
- Loading states for all async operations
- Form validation
- API error handling

## 📈 Future Enhancements

- Admin dashboard for product management
- Advanced search and filtering
- Product reviews and ratings system
- Wishlist functionality
- Multiple payment methods
- Email notifications
- Order tracking with shipping updates
- Prescription upload for regulated products
- Live chat support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Lucas Kilowatt - Fullstack MERN Developer

## 🙏 Acknowledgments

- Product images from Unsplash
- Icons from Heroicons
- UI components from Headless UI
- Styling with Tailwind CSS

---

**Note**: This is a portfolio project demonstrating fullstack development skills with the MERN stack. For security, make sure to:
- Never commit `.env` files with real credentials
- Use `.env.example` as a template
- Keep your MongoDB URI, JWT Secret, and PayPal credentials private
