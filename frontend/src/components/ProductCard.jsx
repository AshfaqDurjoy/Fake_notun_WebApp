import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';

const ProductCard = ({ product }) => {
  const { addToCart, isAuthenticated } = useShop();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <Link to={`/product/${product._id}`} className="block">
        {/* Product Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Available';
            }}
          />
          
          {/* Price/Donation Badge */}
          <div className="absolute top-4 right-4">
            {product.isDonation || product.price === 0 ? (
              <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                FREE
              </span>
            ) : (
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-gray-800 text-white px-2 py-1 rounded text-xs font-medium uppercase tracking-wide">
              {product.category}
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-green-600 transition-colors">
            {product.title}
          </h3>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-3">
            {product.description}
          </p>

          {/* Seller Info */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center text-sm text-gray-500">
              <svg 
                className="w-4 h-4 mr-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>By {product.seller?.name || 'Unknown'}</span>
            </div>
            
            {/* Date */}
            <div className="text-sm text-gray-400">
              {new Date(product.createdAt).toLocaleDateString()}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Link
              to={`/product/${product._id}`}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 text-center py-2 px-4 rounded-md text-sm font-medium transition-colors"
            >
              View Details
            </Link>
            
            {isAuthenticated && (
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Add to Cart
              </button>
            )}
          </div>

          {!isAuthenticated && (
            <div className="mt-2 text-center">
              <Link 
                to="/login" 
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Login to add to cart
              </Link>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;