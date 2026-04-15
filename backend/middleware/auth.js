const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWT_SECRET);
      return next();
    } catch {
      return res.status(401).json({ message: 'Invalid token' });
    }
  }
  // No token — allow if customerEmail is provided in body (localStorage-only users)
  if (req.body && req.body.customerEmail) {
    req.user = { email: req.body.customerEmail, role: 'customer' };
    return next();
  }
  return res.status(401).json({ message: 'No token, unauthorized' });
};
