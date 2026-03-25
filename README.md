# Abar Notun (Again New) - Charitable E-commerce Platform

A full-stack MERN application that enables community-driven sharing of items like clothes, books, and shoes. Users can donate items for free or sell them at very low prices to help those in need.

## 🌟 Features

### Core Features
- **User Authentication**: JWT-based login/signup with Admin and User roles
- **Product Management**: Create, read, update, delete products
- **Categories**: Clothes, Books, Shoes
- **Donation System**: Items can be marked as free (donations) or low-priced
- **Shopping Cart**: Functional cart system handling both free and paid items
- **Search & Filter**: Category filtering and price sorting
- **Responsive Design**: Mobile-first design with Tailwind CSS

### Technical Features
- **Frontend**: React.js with functional components and hooks
- **Backend**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **State Management**: React Context API
- **Styling**: Tailwind CSS
- **Authentication**: JWT tokens
- **File Structure**: Clean, modular architecture

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router, Tailwind CSS
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, bcrypt
- **Development Tools**: nodemon, React Scripts

## 📁 Project Structure

```
Fake_notun/
├── backend/
│   ├── models/
│   │   ├── Product.js          # Product schema
│   │   └── User.js             # User schema with auth
│   ├── routes/
│   │   ├── productRoutes.js    # Product CRUD operations
│   │   └── userRoutes.js       # User auth & management
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── config/
│   │   └── db.js               # Database connection
│   ├── server.js               # Express server setup
│   ├── package.json            # Backend dependencies
│   └── .env.example            # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── Context/
│   │   │   └── ShopContext.jsx # Global state management
│   │   ├── components/
│   │   │   ├── Navbar.jsx      # Navigation component
│   │   │   ├── Hero.jsx        # Hero section
│   │   │   ├── ProductCard.jsx # Product display card
│   │   │   └── Cart.jsx        # Shopping cart sidebar
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Landing page
│   │   │   ├── Shop.jsx        # Product listing with filters
│   │   │   ├── Product.jsx     # Individual product details
│   │   │   ├── Donate.jsx      # Product upload form
│   │   │   └── Login.jsx       # Authentication page
│   │   ├── App.js              # Main app component with routing
│   │   ├── index.js            # React entry point
│   │   └── index.css           # Tailwind styles
│   ├── public/
│   │   └── index.html          # HTML template
│   ├── package.json            # Frontend dependencies
│   ├── tailwind.config.js      # Tailwind configuration
│   └── postcss.config.js       # PostCSS configuration
└── README.md                   # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Fake_notun
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**
   ```bash
   cd ../backend
   cp .env.example .env
   ```
   
   Edit the `.env` file with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/abarnotun
   JWT_SECRET=your_super_secure_jwt_secret_key_here
   FRONTEND_URL=http://localhost:3000
   ```

5. **Database Setup**
   - Start MongoDB service on your machine
   - Or create a MongoDB Atlas cluster and update the connection string

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server runs on `http://localhost:5000`

2. **Start the Frontend Server**
   ```bash
   cd frontend
   npm start
   ```
   Application runs on `http://localhost:3000`

## 🔧 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product (auth required)
- `PUT /api/products/:id` - Update product (owner/admin)
- `DELETE /api/products/:id` - Delete product (owner/admin)
- `GET /api/products/user/mine` - Get current user's products

## 🎯 Usage Examples

### Creating a Donation
1. Register/Login to the platform
2. Navigate to "Donate" page
3. Fill in item details (title, description, category, image URL)
4. Check "This is a donation (FREE)" for free items
5. Submit to list the item

### Shopping for Items
1. Visit the "Shop" page
2. Use category filters (All, Clothes, Books, Shoes)
3. Sort by price or date
4. Search for specific items
5. Add items to cart and checkout

### User Roles
- **User**: Can create, edit, and delete their own products
- **Admin**: Can manage all products and users

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Input validation and sanitization
- Protected routes with middleware
- CORS configuration
- Environment variable protection

## 🎨 Design Principles

### Clean Code
- Functional components with hooks
- Strict equality (`!==`) operators
- Complete dependency arrays in `useEffect`
- Modular component structure

### UI/UX
- Mobile-first responsive design
- Accessible navigation and forms
- Clear visual hierarchy
- Loading states and error handling
- Consistent color scheme (Green primary theme)

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/DigitalOcean)
1. Set production environment variables
2. Configure MongoDB connection string
3. Deploy with your preferred platform

### Frontend Deployment (Netlify/Vercel/Surge)
1. Build the production bundle: `npm run build`
2. Deploy the `build` folder
3. Configure redirects for React Router

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with love for community sharing and helping those in need
- Inspired by the concept of giving items a "second life"
- "Abar Notun" means "Again New" in Bengali

## 📞 Support

For support, email support@abarnotun.com or join our community Discord.

---

**Made with ❤️ for building stronger communities through sharing.**