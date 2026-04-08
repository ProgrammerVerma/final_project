'use strict';

const logger = require('../utils/logger');
const { NODE_ENV } = require('../config/env');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (errorHandler.js), A05 Security Misconfiguration
 *
 * Global Express error handler — must be registered LAST in server.js.
 * Signature must have exactly 4 parameters so Express recognises it as
 * an error-handling middleware.
 *
 * Security rules enforced here:
 *  - Stack traces NEVER appear in responses
 *  - In production, the response message is always generic
 *  - Full error details (message + stack) are logged internally only
 */

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Always log the full error server-side
  logger.error(`[${req.method}] ${req.originalUrl} — ${err.message}`);
  if (err.stack) {
    logger.error(err.stack);
  }

  // Determine the HTTP status code
  const statusCode = err.statusCode || err.status || 500;

  // Build response — never expose stack traces
  const responseBody = {
    success: false,
    message:
      NODE_ENV === 'development'
        ? err.message || 'Something went wrong.'
        : 'Something went wrong. Please try again later.',
  };

  res.status(statusCode).json(responseBody);
};

module.exports = errorHandler;
