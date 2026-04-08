'use strict';

require('dotenv').config();

/**
 * Layer: Configuration (Server Foundation — Build Step 1)
 * Satisfies: Section 2 (config/env.js), A05 Security Misconfiguration
 *
 * Loads and validates all required environment variables. Every other server
 * file reads from this module — never from process.env directly. If any
 * required variable is missing, the server crashes immediately with a clear
 * diagnostic message.
 */

const required = [
  'MONGO_URI',
  'JWT_SECRET',
  'JWT_EXPIRES_IN',
];

for (const key of required) {
  if (!process.env[key]) {
    throw new Error(
      `[env.js] Missing required environment variable: ${key}. ` +
      `Server cannot start without it. Check your server/.env file.`
    );
  }
}

const UPLOAD_MAX_SIZE_MB = parseInt(process.env.UPLOAD_MAX_SIZE_MB || '5', 10);
if (isNaN(UPLOAD_MAX_SIZE_MB) || UPLOAD_MAX_SIZE_MB <= 0) {
  throw new Error('[env.js] UPLOAD_MAX_SIZE_MB must be a positive integer.');
}

const ALLOWED_FILE_TYPES = (
  process.env.ALLOWED_FILE_TYPES || 'image/jpeg,image/png,application/pdf'
)
  .split(',')
  .map((t) => t.trim())
  .filter(Boolean);

module.exports = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
  NODE_ENV: process.env.NODE_ENV || 'development',
  UPLOAD_MAX_SIZE_BYTES: UPLOAD_MAX_SIZE_MB * 1024 * 1024,
  ALLOWED_FILE_TYPES,
};
