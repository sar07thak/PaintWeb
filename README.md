# 🛍️ ShopEasy - MERN E-Commerce Website

An **end-to-end full-stack E-Commerce application** built with the **MERN stack (MongoDB, Express, React, Node.js)**.  
It offers a seamless shopping experience with product browsing, cart management, secure payments, and a powerful **Admin Dashboard** for managing products, orders, and users.

## 🌐 Live Demo
[ShopEasy Live](https://shoppingwebsite-17.onrender.com/)

---

## ✨ Features

### 👤 User Side
- **Authentication:** Secure SignUp & Login using **JWT**.
- **Profile Management:** Edit user profile information.
- **Password Management:** Update or reset password securely.
- **Product Browsing:** View and search for products with detailed information.
- **Shopping Cart:** Add, remove, and update cart items.
- **Secure Checkout:** Integrated payment processing.
- **Order History:** Track personal orders and status.

### 🛠️ Admin Panel
- **Dashboard:** Manage store operations from one place.
- **Product Management:** Add, update, delete products.
- **Order Management:** View and update customer orders.
- **User Management:** See all registered users.
- **Review Management:** Monitor and delete product reviews.

---

## 🔑 Admin Access
You can log in as an **Admin** using these credentials:
- Email: a.yadav7088@gmail.com
- Password: 1234567890

---

## 🛠️ Tech Stack & Libraries

### 🚧 Frontend
- **React.js** – UI library (v19.1.0)
- **Vite** – Fast development environment
- **React Router DOM** – Client-side routing
- **Redux Toolkit** – State management
- **Material UI (MUI)** – UI components
- **TailwindCSS** – Styling
- **Axios** – API requests
- **React Toastify** – Notifications

### 🧩 Backend
- **Node.js** – Server runtime
- **Express.js** – Web framework
- **Mongoose** – MongoDB ODM
- **jsonwebtoken (JWT)** – Token authentication
- **bcrypt.js** – Password hashing
- **dotenv** – Environment variables
- **express-fileupload** – Middleware for handling file uploads
- **Cloudinary** – Cloud service for image management
- **Razorpay** – Payment processing

### ☁️ Deployment & Database
- **Render** – Hosting (frontend & backend)
- **MongoDB Atlas** – Cloud database

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local instance or MongoDB Atlas account)
- Cloudinary account for image storage
- Razorpay account for payment processing

### 📦 Backend Setup
```bash
# 1. Navigate to backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Create .env file and add variables
#    Example:
#    PORT=5000
#    DB_CONNECT_STRING=your_mongo_connection_string
#    SECRET_KEY=your_jwt_secret_key
#    CLOUDINARY_NAME=your_cloudinary_name
#    API_KEY=your_cloudinary_api_key
#    API_SEC=your_cloudinary_api_secret
#    RAZORPAY_API_KEY=your_razorpay_api_key
#    RAZORPAY_API_SECRET=your_razorpay_api_secret
touch .env

# 4. Start development server
npm run dev
```

### 📦 Frontend Setup
```bash
# 1. Navigate to frontend folder
cd Frontend1

# 2. Install dependencies
npm install

# 3. Create .env file and add backend URL
#    Example:
#    VITE_BACKEND_URL=http://localhost:5000
touch .env

# 4. Start development server
npm run dev
```

### 🌐 Running the Application
1. The backend server will run on `http://localhost:5000`
2. The frontend development server will run on `http://localhost:5000` (Vite proxy configured to forward API requests to backend)
3. Open your browser and navigate to `http://localhost:5000` to access the application

---

## 📦 Folder Structure
```
/
├── backend/
│   ├── config/
│   ├── controller/
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── productController.js
│   │   └── userController.js
│   ├── middleware/
│   ├── modals/
│   ├── route/
│   ├── utils/
│   ├── .env
│   └── index.js
│
└── Frontend1/
    ├── public/
    └── src/
        ├── Admin/
        ├── assets/
        ├── cart/
        ├── components/
        ├── features/
        ├── Orders/
        ├── pages/
        ├── User/
        ├── App.jsx
        └── main.jsx
```

---

## 📋 API Endpoints

### Authentication
- `POST /api/v1/register` - Register new user
- `POST /api/v1/login` - Login user
- `POST /api/v1/logout` - Logout user
- `GET /api/v1/fetchprofile` - Get user profile
- `PUT /api/v1/updateprofile` - Update profile
- `PUT /api/v1/updatepassword` - Update password
- `POST /api/v1/requestresetpassword` - Request password reset
- `POST /api/v1/reset/:token` - Reset password

### Products
- `GET /api/v1/getproducts` - Get all products
- `GET /api/v1/getsingleproduct/:id` - Get single product
- `POST /api/v1/admin/createproduct` - Create product (Admin only)
- `PUT /api/v1/admin/updateproduct/:id` - Update product (Admin only)
- `DELETE /api/v1/admin/deleteproduct/:id` - Delete product (Admin only)
- `PUT /api/v1/createreview` - Create product review
- `GET /api/v1/admin/review/:id` - Get product reviews (Admin only)
- `DELETE /api/v1/admin/review` - Delete product review (Admin only)

### Orders
- `POST /api/v1/new/order` - Create new order
- `GET /api/v1/order/:id` - Get single order (User)
- `GET /api/v1/orders/user` - Get all user orders
- `GET /api/v1/admin/order/:id` - Get single order (Admin only)
- `GET /api/v1/admin/orders` - Get all orders (Admin only)
- `PUT /api/v1/admin/order/:id` - Update order status (Admin only)
- `DELETE /api/v1/admin/order/:id` - Delete order (Admin only)

### Payment
- `POST /api/v1/payment/process` - Process payment
- `GET /api/v1/getKey` - Get Razorpay API key
- `POST /api/v1/paymentVerification` - Verify payment

---

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
DB_CONNECT_STRING=your_mongo_connection_string
SECRET_KEY=your_jwt_secret_key
CLOUDINARY_NAME=your_cloudinary_name
API_KEY=your_cloudinary_api_key
API_SEC=your_cloudinary_api_secret
RAZORPAY_API_KEY=your_razorpay_api_key
RAZORPAY_API_SECRET=your_razorpay_api_secret
NODE_ENV=development
```

### Frontend (.env)
```
VITE_BACKEND_URL=http://localhost:5000
```

---

## 🏗️ Project Architecture

This application follows a modern MERN stack architecture:
- **Frontend**: Built with React and Vite for fast development
- **State Management**: Redux Toolkit for efficient state management
- **Backend**: Express.js API with MongoDB database
- **Authentication**: JWT-based authentication system
- **File Storage**: Cloudinary for image uploads
- **Payment Processing**: Razorpay integration
- **Styling**: Tailwind CSS and Material UI

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request