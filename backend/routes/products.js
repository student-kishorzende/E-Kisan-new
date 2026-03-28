const router = require('express').Router();
const Product = require('../models/Product');
const protect = require('../middleware/auth');

// GET /api/products — all published products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({ active: true }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/my — farmer's own products
router.get('/my', protect, async (req, res) => {
  try {
    const products = await Product.find({ farmerEmail: req.user.email }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products — farmer adds product
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'farmer') return res.status(403).json({ message: 'Only farmers can add products' });
    const { emoji, name, category, price, stock } = req.body;
    const product = await Product.create({
      farmerEmail: req.user.email,
      farmerName: req.body.farmerName || '',
      location: req.body.location || 'India',
      emoji: emoji || '📦',
      name, category, price,
      stock: stock || 0
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/products/:id — farmer removes product
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, farmerEmail: req.user.email },
      { active: false },
      { new: true }
    );
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
