'use strict';

const { verifyToken } = require('../utils/tokenUtils');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (auth.js), A07 Identification & Authentication Failures,
 *            A01 Broken Access Control
 *
 * Verifies the JWT from the Authorization header and attaches req.user.
 * Never calls next(err) — handles and responds directly to keep error
 * format consistent regardless of downstream middleware order.
 */

const auth = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: No token provided.',
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    // Attach minimal user context — never the full user document
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid or expired token.',
    });
  }
};

module.exports = { auth };
