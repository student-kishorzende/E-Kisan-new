const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  farmerEmail: { type: String, required: true },
  farmerName:  { type: String, default: '' },
  location:    { type: String, default: 'India' },
  emoji:       { type: String, default: '📦' },
  name:        { type: String, required: true },
  category:    { type: String, required: true },
  price:       { type: String, required: true },
  stock:       { type: Number, default: 0 },
  active:      { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
