const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['clothes', 'books', 'shoes']
  },
  imageUrl: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  isDonation: {
    type: Boolean,
    required: true,
    default: false
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better search performance
ProductSchema.index({ 
  category: 1, 
  isDonation: 1, 
  price: 1, 
  isAvailable: 1 
});

module.exports = mongoose.model('Product', ProductSchema);