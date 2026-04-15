const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const makeToken = (user) => jwt.sign(
  { id: user._id, email: user.email, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, phone } = req.body;
    if (!name || !email || !password || !role)
      return res.status(400).json({ ok: false, error: 'All fields required' });

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ ok: false, error: 'Email already registered' });

    const user = await User.create({ name, email, password, role, phone: phone || '' });
    res.status(201).json({
      ok: true,
      data: {
        token: makeToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone || '' }
      }
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password)))
      return res.status(401).json({ ok: false, error: 'Invalid email or password' });

    res.json({
      ok: true,
      data: {
        token: makeToken(user),
        user: { id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone || '', photo: user.photo || '', location: user.location || '' }
      }
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// GET /api/auth/me
router.get('/me', require('../middleware/auth'), async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/auth/profile
router.put('/profile', require('../middleware/auth'), async (req, res) => {
  try {
    const { name, phone, location, farmDesc, photo } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, location, farmDesc, photo },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
