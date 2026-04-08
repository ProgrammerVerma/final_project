'use strict';

const { NODE_ENV } = require('../config/env');

/**
 * Layer: Utils (Build Step 4 — written early because db.js and errorHandler.js depend on it)
 * Satisfies: Section 7 (utils/logger.js), A09 Security Logging
 *
 * Thin logging wrapper. In development, writes to stdout/stderr with a
 * timestamp prefix. In production this can be swapped for a file-based
 * logger (e.g. winston) without changing any call site.
 */

const timestamp = () => new Date().toISOString();

const logger = {
  info: (...args) => {
    console.info(`[${timestamp()}] [INFO]`, ...args);
  },
  warn: (...args) => {
    console.warn(`[${timestamp()}] [WARN]`, ...args);
  },
  error: (...args) => {
    console.error(`[${timestamp()}] [ERROR]`, ...args);
  },
};

module.exports = logger;
