'use strict';

const jwt = require('jsonwebtoken');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

/**
 * Layer: Utils (Build Step 4)
 * Satisfies: Section 7 (tokenUtils.js), A07 Identification & Authentication Failures
 *
 * Centralises all JWT operations. Only these two functions are allowed to
 * sign or verify tokens anywhere in the codebase.
 */

/**
 * Signs a new JWT.
 * @param {{ id: string, email: string, role: string }} payload
 * @returns {string} Signed JWT string
 */
const generateToken = (payload) => {
  return jwt.sign(
    { id: payload.id, email: payload.email, role: payload.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

/**
 * Verifies and decodes a JWT.
 * Throws JsonWebTokenError or TokenExpiredError on failure.
 * @param {string} token
 * @returns {{ id: string, email: string, role: string, iat: number, exp: number }}
 */
const verifyToken = (token) => {
  return jwt.verify(token, JWT_SECRET);
};

module.exports = { generateToken, verifyToken };
