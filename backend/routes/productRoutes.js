const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { auth, adminAuth } = require('../middleware/auth');

// GET /api/products - Get all products with filtering and sorting
router.get('/', async (req, res) => {
  try {
    const { category, isDonation, sortBy, sortOrder } = req.query;
    
    // Build filter object
    const filter = { isAvailable: true };
    
    if (category && category !== 'all') {
      filter.category = category;
    }
    
    if (isDonation !== undefined) {
      filter.isDonation = isDonation === 'true';
    }

    // Build sort object
    let sort = {};
    if (sortBy === 'price') {
      sort.price = sortOrder === 'desc' ? -1 : 1;
    } else if (sortBy === 'newest') {
      sort.createdAt = -1;
    } else if (sortBy === 'oldest') {
      sort.createdAt = 1;
    } else {
      sort.createdAt = -1; // default sort by newest
    }

    const products = await Product.find(filter)
      .populate('seller', 'name email')
      .sort(sort);

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// GET /api/products/:id - Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'name email phone');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// POST /api/products - Create new product (requires authentication)
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category, imageUrl, price, isDonation } = req.body;

    // Validation
    if (!title || !description || !category || !imageUrl || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    if (!['clothes', 'books', 'shoes'].includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category'
      });
    }

    const product = new Product({
      title,
      description,
      category,
      imageUrl,
      price: isDonation ? 0 : price,
      isDonation: isDonation || price === 0,
      seller: req.user._id
    });

    await product.save();

    const populatedProduct = await Product.findById(product._id)
      .populate('seller', 'name email');

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: populatedProduct
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// PUT /api/products/:id - Update product (owner or admin only)
router.put('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if user owns the product or is admin
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this product'
      });
    }

    const { title, description, category, imageUrl, price, isDonation, isAvailable } = req.body;

    const updateData = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (category && ['clothes', 'books', 'shoes'].includes(category)) updateData.category = category;
    if (imageUrl) updateData.imageUrl = imageUrl;
    if (price !== undefined) updateData.price = isDonation ? 0 : price;
    if (isDonation !== undefined) updateData.isDonation = isDonation;
    if (isAvailable !== undefined) updateData.isAvailable = isAvailable;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('seller', 'name email');

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// DELETE /api/products/:id - Delete product (owner or admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Check if user owns the product or is admin
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this product'
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

// GET /api/products/user/mine - Get current user's products
router.get('/user/mine', auth, async (req, res) => {
  try {
    const products = await Product.find({ seller: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
});

module.exports = router;