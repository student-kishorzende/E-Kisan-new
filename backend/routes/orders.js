const router = require('express').Router();
const Order = require('../models/Order');
const protect = require('../middleware/auth');

// POST /api/orders — place order
router.post('/', protect, async (req, res) => {
  try {
    const { orderId, farmerEmail, farmerName, product, qty, amount, upiRef, date } = req.body;
    // Strip currency symbol from amount and convert to number
    const amountNum = parseFloat(String(amount).replace(/[^\d.]/g, '')) || 0;
    const order = await Order.create({
      orderId: orderId || ('#ORD-' + Date.now().toString().slice(-6)),
      customerEmail: req.user.email,
      customerName: req.body.customerName || '',
      farmerEmail: farmerEmail || '',
      farmerName: farmerName || '',
      product, qty: qty || 1,
      amount: amountNum,
      upiRef: upiRef || '',
      date: date || new Date().toISOString().slice(0, 10)
    });
    res.status(201).json({ ok: true, data: order });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET /api/orders/all — admin only (must be before /:orderId)
router.get('/all', protect, async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/my — customer's orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ customerEmail: req.user.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/farmer — farmer's received orders
router.get('/farmer', protect, async (req, res) => {
  try {
    const orders = await Order.find({ farmerEmail: req.user.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/:orderId/status — farmer updates status
router.put('/:orderId/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ ok: true, data: order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
