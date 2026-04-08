'use strict';

const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { validateLogin } = require('../middleware/validate');
const { loginRateLimiter } = require('../middleware/rateLimiter');
const { login, logout, me } = require('../controllers/authController');

/**
 * Layer: Routes (Build Step 6)
 * Mounted at: /api/auth
 * Satisfies: A07 (rate limiting on login), A09 (audit logging in controller)
 */

// Public — rate limited + validated
router.post('/login', loginRateLimiter, validateLogin, login);

// Authenticated — JWT required
router.post('/logout', auth, logout);
router.get('/me', auth, me);

module.exports = router;
