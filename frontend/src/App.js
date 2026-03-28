import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './Context/ShopContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import Navbar from './components/Navbar';
import Cart from './components/Cart';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Donate from './pages/Donate';
import Login from './pages/Login';
import Community from './pages/Community';
import Contact from './pages/Contact';

// Custom hook for clearing messages on route change
import { useShop } from './Context/ShopContext';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const MessageCleaner = () => {
  const { clearMessages } = useShop();
  const location = useLocation();

  useEffect(() => {
    // Clear messages when route changes
    clearMessages();
  }, [location.pathname, clearMessages]);

  return null;
};

function App() {
  return (
    <ShopProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <div className="App min-h-screen bg-gray-50">
          {/* Navigation */}
          <Navbar />
          
          {/* Message Cleaner */}
          <MessageCleaner />

          {/* Cart Sidebar */}
          <Cart />

          {/* Main Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/community" element={<Community />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Login />} />
              
              {/* 404 Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

          {/* Toast Notifications */}
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
          />
        </div>
      </Router>
    </ShopProvider>
  );
}

// 404 Component
const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full text-center">
        <div className="mb-4">
          <svg 
            className="w-24 h-24 text-gray-300 mx-auto" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647zm0 0A7.962 7.962 0 0124 12h-4a8 8 0 00-8 8.292z" 
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Page Not Found</h2>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="/"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-block"
        >
          Go Home
        </a>
      </div>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-green-600 mb-4">Abar Notun</h3>
            <p className="text-gray-600 mb-4 max-w-md">
              Building stronger communities through sharing. Give items a second life 
              and help those in need by donating or selling at very low prices.
            </p>
            <div className="text-sm text-gray-500">
              <p>"Again New" - Every item deserves another chance</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/" className="hover:text-green-600 transition-colors">Home</a></li>
              <li><a href="/shop" className="hover:text-green-600 transition-colors">Shop</a></li>
              <li><a href="/community" className="hover:text-green-600 transition-colors">Community</a></li>
              <li><a href="/donate" className="hover:text-green-600 transition-colors">Donate</a></li>
              <li><a href="/contact" className="hover:text-green-600 transition-colors">Contact</a></li>
              <li><a href="/login" className="hover:text-green-600 transition-colors">Login</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-600">
              <li><a href="/shop?category=clothes" className="hover:text-green-600 transition-colors">Clothes</a></li>
              <li><a href="/shop?category=books" className="hover:text-green-600 transition-colors">Books</a></li>
              <li><a href="/shop?category=shoes" className="hover:text-green-600 transition-colors">Shoes</a></li>
              <li><a href="/shop?isDonation=true" className="hover:text-green-600 transition-colors">Free Items</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Abar Notun. Built with ❤️ for community sharing.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Privacy Policy</span>
                <span className="text-sm">Privacy</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Terms of Service</span>
                <span className="text-sm">Terms</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-500">
                <span className="sr-only">Contact</span>
                <span className="text-sm">Contact</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default App;