const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, default: 4.0 },
  prepTime: { type: String, default: '20-30 min' },
  isVeg: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('MenuItem', menuItemSchema);
