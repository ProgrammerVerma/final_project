'use strict';

const rateLimit = require('express-rate-limit');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (rateLimiter.js), A07 Authentication Failures,
 *            Denial of Service (STRIDE)
 *
 * Applied exclusively to POST /api/auth/login.
 * Max 10 attempts per IP per 15-minute window.
 * Repeated login failures are also captured in audit logs by the controller.
 */

const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,                   // max requests per window per IP
  standardHeaders: true,     // return rate limit info in RateLimit-* headers
  legacyHeaders: false,      // disable X-RateLimit-* headers
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      message: 'Too many login attempts. Please try again in 15 minutes.',
    });
  },
});

module.exports = { loginRateLimiter };
