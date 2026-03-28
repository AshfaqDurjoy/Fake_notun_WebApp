// Replace line 1 with this:
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';// Initial state
const initialState = {
  // User state
  user: null,
  isAuthenticated: false,
  token: localStorage.getItem('token'),
  loading: false,

  // Products state
  products: [],
  filteredProducts: [],
  categories: ['all', 'clothes', 'books', 'shoes'],
  selectedCategory: 'all',
  sortBy: 'newest',
  
  // Posts state
  posts: [],
  postCategories: ['all', 'stories', 'requests', 'news', 'updates'],
  selectedPostCategory: 'all',
  postSortBy: 'newest',
  postsLoading: false,
  
  // Cart state
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  cartCount: 0,
  
  // UI state
  showCart: false,
  error: null,
  success: null
};

// Action types
const actionTypes = {
  // Auth actions
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  AUTH_ERROR: 'AUTH_ERROR',
  
  // Product actions
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_CATEGORY: 'SET_CATEGORY',
  SET_SORT: 'SET_SORT',
  FILTER_PRODUCTS: 'FILTER_PRODUCTS',
  
  // Post actions
  SET_POSTS: 'SET_POSTS',
  SET_POST_CATEGORY: 'SET_POST_CATEGORY',
  SET_POST_SORT: 'SET_POST_SORT',
  SET_POSTS_LOADING: 'SET_POSTS_LOADING',
  ADD_POST: 'ADD_POST',
  UPDATE_POST: 'UPDATE_POST',
  DELETE_POST: 'DELETE_POST',
  LIKE_POST: 'LIKE_POST',
  ADD_COMMENT: 'ADD_COMMENT',
  
  // Cart actions
  ADD_TO_CART: 'ADD_TO_CART',
  REMOVE_FROM_CART: 'REMOVE_FROM_CART',
  UPDATE_CART: 'UPDATE_CART',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_CART: 'TOGGLE_CART',
  
  // UI actions
  SET_ERROR: 'SET_ERROR',
  SET_SUCCESS: 'SET_SUCCESS',
  CLEAR_MESSAGES: 'CLEAR_MESSAGES'
};

// Reducer function
const shopReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.LOGIN_SUCCESS:
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        loading: false,
        error: null
      };

    case actionTypes.LOGOUT:
      localStorage.removeItem('token');
      localStorage.removeItem('cart');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        cart: [],
        cartCount: 0,
        loading: false
      };

    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload
      };

    case actionTypes.AUTH_ERROR:
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: action.payload
      };

    case actionTypes.SET_PRODUCTS:
      return {
        ...state,
        products: action.payload,
        filteredProducts: action.payload
      };

    case actionTypes.SET_CATEGORY:
      return {
        ...state,
        selectedCategory: action.payload
      };

    case actionTypes.SET_SORT:
      return {
        ...state,
        sortBy: action.payload
      };

    case actionTypes.FILTER_PRODUCTS:
      let filtered = [...state.products];
      
      // Filter by category
      if (state.selectedCategory !== 'all') {
        filtered = filtered.filter(product => 
          product.category === state.selectedCategory
        );
      }
      
      // Sort products
      filtered.sort((a, b) => {
        switch (state.sortBy) {
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'oldest':
            return new Date(a.createdAt) - new Date(b.createdAt);
          case 'newest':
          default:
            return new Date(b.createdAt) - new Date(a.createdAt);
        }
      });

      return {
        ...state,
        filteredProducts: filtered
      };

    case actionTypes.ADD_TO_CART:
      const existingItem = state.cart.find(item => 
        item._id === action.payload._id
      );
      
      let updatedCart;
      if (existingItem) {
        updatedCart = state.cart.map(item =>
          item._id === action.payload._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        updatedCart = [...state.cart, { 
          ...action.payload, 
          quantity: 1 
        }];
      }
      
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return {
        ...state,
        cart: updatedCart,
        cartCount: updatedCart.reduce((total, item) => total + item.quantity, 0)
      };

    case actionTypes.REMOVE_FROM_CART:
      const filteredCart = state.cart.filter(item => 
        item._id !== action.payload
      );
      localStorage.setItem('cart', JSON.stringify(filteredCart));
      return {
        ...state,
        cart: filteredCart,
        cartCount: filteredCart.reduce((total, item) => total + item.quantity, 0)
      };

    case actionTypes.UPDATE_CART:
      const updatedCartItems = state.cart.map(item =>
        item._id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);
      
      localStorage.setItem('cart', JSON.stringify(updatedCartItems));
      return {
        ...state,
        cart: updatedCartItems,
        cartCount: updatedCartItems.reduce((total, item) => total + item.quantity, 0)
      };

    case actionTypes.CLEAR_CART:
      localStorage.removeItem('cart');
      return {
        ...state,
        cart: [],
        cartCount: 0
      };

    case actionTypes.TOGGLE_CART:
      return {
        ...state,
        showCart: !state.showCart
      };

    case actionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        loading: false
      };

    case actionTypes.SET_SUCCESS:
      return {
        ...state,
        success: action.payload,
        error: null,
        loading: false
      };

    case actionTypes.CLEAR_MESSAGES:
      // Add this line to stop the loop: if there are no messages, do nothing!
      if (!state.error && !state.success) return state; 
      
      return {
        ...state,
        error: null,
        success: null
      };
    // Post actions
    case actionTypes.SET_POSTS:
      return {
        ...state,
        posts: action.payload
      };

    case actionTypes.SET_POST_CATEGORY:
      return {
        ...state,
        selectedPostCategory: action.payload
      };

    case actionTypes.SET_POST_SORT:
      return {
        ...state,
        postSortBy: action.payload
      };

    case actionTypes.SET_POSTS_LOADING:
      return {
        ...state,
        postsLoading: action.payload
      };

    case actionTypes.ADD_POST:
      return {
        ...state,
        posts: [action.payload, ...state.posts]
      };

    case actionTypes.UPDATE_POST:
      return {
        ...state,
        posts: state.posts.map(post =>
          post._id === action.payload._id ? action.payload : post
        )
      };

    case actionTypes.DELETE_POST:
      return {
        ...state,
        posts: state.posts.filter(post => post._id !== action.payload)
      };

    case actionTypes.LIKE_POST:
      return {
        ...state,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { 
                ...post, 
                likes: action.payload.isLiked 
                  ? [...post.likes, action.payload.userId]
                  : post.likes.filter(id => id !== action.payload.userId),
                likeCount: action.payload.likeCount
              }
            : post
        )
      };

    case actionTypes.ADD_COMMENT:
      return {
        ...state,
        posts: state.posts.map(post =>
          post._id === action.payload.postId
            ? { 
                ...post, 
                comments: [...post.comments, action.payload.comment],
                commentCount: post.commentCount + 1
              }
            : post
        )
      };

    default:
      return state;
  }
};

// Create context
const ShopContext = createContext();

// Custom hook to use shop context
export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within ShopProvider');
  }
  return context;
};

// Shop provider component
export const ShopProvider = ({ children }) => {
  const [state, dispatch] = useReducer(shopReducer, {
    ...initialState,
    cartCount: initialState.cart.reduce((total, item) => total + item.quantity, 0)
  });

  // API base URL
  const API_URL = 'http://localhost:5000/api';

  // Auth methods
  const login = async (email, password) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.LOGIN_SUCCESS,
          payload: {
            user: data.user,
            token: data.token
          }
        });
        dispatch({
          type: actionTypes.SET_SUCCESS,
          payload: 'Login successful!'
        });
        return { success: true };
      } else {
        dispatch({
          type: actionTypes.SET_ERROR,
          payload: data.message
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Network error. Please try again.'
      });
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const register = async (userData) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      const response = await fetch(`${API_URL}/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.LOGIN_SUCCESS,
          payload: {
            user: data.user,
            token: data.token
          }
        });
        dispatch({
          type: actionTypes.SET_SUCCESS,
          payload: 'Registration successful!'
        });
        return { success: true };
      } else {
        dispatch({
          type: actionTypes.SET_ERROR,
          payload: data.message
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Network error. Please try again.'
      });
      return { success: false, message: 'Network error. Please try again.' };
    }
  };

  const logout = () => {
    dispatch({ type: actionTypes.LOGOUT });
  };

  // Product methods
  const fetchProducts = async (filters = {}) => {
    try {
      const query = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/products${query ? `?${query}` : ''}`);
      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.SET_PRODUCTS,
          payload: data.data
        });
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to fetch products'
      });
    }
  };

  const createProduct = async (productData) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`
        },
        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.SET_SUCCESS,
          payload: 'Product created successfully!'
        });
        // Refresh products
        fetchProducts();
        return { success: true };
      } else {
        dispatch({
          type: actionTypes.SET_ERROR,
          payload: data.message
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to create product'
      });
      return { success: false, message: 'Failed to create product' };
    }
  };

  // Filter and sort methods
  const setCategory = (category) => {
    dispatch({ type: actionTypes.SET_CATEGORY, payload: category });
    dispatch({ type: actionTypes.FILTER_PRODUCTS });
  };

  const setSortBy = (sortBy) => {
    dispatch({ type: actionTypes.SET_SORT, payload: sortBy });
    dispatch({ type: actionTypes.FILTER_PRODUCTS });
  };

  // Cart methods
  const addToCart = (product) => {
    dispatch({ type: actionTypes.ADD_TO_CART, payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_CART, payload: productId });
  };

  const updateCart = (productId, quantity) => {
    dispatch({ 
      type: actionTypes.UPDATE_CART, 
      payload: { id: productId, quantity } 
    });
  };

  const clearCart = () => {
    dispatch({ type: actionTypes.CLEAR_CART });
  };

  const toggleCart = () => {
    dispatch({ type: actionTypes.TOGGLE_CART });
  };

  // UI methods
  const clearMessages = useCallback(() => {
    dispatch({ type: actionTypes.CLEAR_MESSAGES });
  }, []);

  // Post methods
  const fetchPosts = async (filters = {}) => {
    try {
      dispatch({ type: actionTypes.SET_POSTS_LOADING, payload: true });
      
      const query = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/posts${query ? `?${query}` : ''}`);
      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.SET_POSTS,
          payload: data.data
        });
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to fetch posts'
      });
    } finally {
      dispatch({ type: actionTypes.SET_POSTS_LOADING, payload: false });
    }
  };

  const createPost = async (postData) => {
    try {
      dispatch({ type: actionTypes.SET_LOADING, payload: true });
      
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`
        },
        body: JSON.stringify(postData),
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.ADD_POST,
          payload: data.data
        });
        dispatch({
          type: actionTypes.SET_SUCCESS,
          payload: 'Post created successfully!'
        });
        return { success: true };
      } else {
        dispatch({
          type: actionTypes.SET_ERROR,
          payload: data.message
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to create post'
      });
      return { success: false, message: 'Failed to create post' };
    }
  };

  const likePost = async (postId) => {
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/like`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.LIKE_POST,
          payload: {
            postId,
            userId: state.user.id,
            likeCount: data.data.likeCount,
            isLiked: data.data.isLiked
          }
        });
        return { success: true };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to like post'
      });
    }
  };

  const addComment = async (postId, text) => {
    try {
      const response = await fetch(`${API_URL}/posts/${postId}/comment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${state.token}`
        },
        body: JSON.stringify({ text })
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.ADD_COMMENT,
          payload: {
            postId,
            comment: data.data
          }
        });
        return { success: true };
      }
    } catch (error) {
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: 'Failed to add comment'
      });
    }
  };

  const setPostCategory = (category) => {
    dispatch({ type: actionTypes.SET_POST_CATEGORY, payload: category });
  };

  const setPostSortBy = (sortBy) => {
    dispatch({ type: actionTypes.SET_POST_SORT, payload: sortBy });
  };

  // Submit contact form
  const submitContactForm = async (formData) => {
    dispatch({ type: actionTypes.SET_LOADING, payload: true });

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        dispatch({
          type: actionTypes.SET_SUCCESS,
          payload: data.message
        });
        return { success: true, message: data.message };
      } else {
        dispatch({
          type: actionTypes.SET_ERROR,
          payload: data.message || 'Failed to submit contact form'
        });
        return { success: false, message: data.message };
      }
    } catch (error) {
      const errorMessage = 'Failed to submit contact form. Please try again.';
      dispatch({
        type: actionTypes.SET_ERROR,
        payload: errorMessage
      });
      return { success: false, message: errorMessage };
    } finally {
      dispatch({ type: actionTypes.SET_LOADING, payload: false });
    }
  };

  // Effect to check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const response = await fetch(`${API_URL}/users/me`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          const data = await response.json();

          if (data.success) {
            dispatch({
              type: actionTypes.LOGIN_SUCCESS,
              payload: {
                user: data.data,
                token
              }
            });
          } else {
            dispatch({ type: actionTypes.AUTH_ERROR, payload: null });
          }
        } catch (error) {
          dispatch({ type: actionTypes.AUTH_ERROR, payload: null });
        }
      }
    };

    checkAuth();
  }, []);

  // Effect to filter products when category or sort changes
  useEffect(() => {
    dispatch({ type: actionTypes.FILTER_PRODUCTS });
  }, [state.selectedCategory, state.sortBy, state.products]);

  // Context value
  const contextValue = {
    // State
    ...state,
    
    // Methods
    login,
    register,
    logout,
    fetchProducts,
    createProduct,
    setCategory,
    setSortBy,
    addToCart,
    removeFromCart,
    updateCart,
    clearCart,
    toggleCart,
    clearMessages,
    // Post methods
    fetchPosts,
    createPost,
    likePost,
    addComment,
    setPostCategory,
    setPostSortBy,
    
    // Contact methods
    submitContactForm
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {children}
    </ShopContext.Provider>
  );
};