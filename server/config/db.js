'use strict';

const mongoose = require('mongoose');
const { MONGO_URI } = require('./env');
const logger = require('../utils/logger');

/**
 * Layer: Configuration (Server Foundation — Build Step 1)
 * Satisfies: Section 3 (config/db.js)
 *
 * Establishes the MongoDB connection via Mongoose. Called once at startup
 * in server.js. Crashes the process on initial connection failure so the
 * server never runs in a partially-configured state.
 */

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      // Mongoose 7+ no longer needs these flags, but kept for clarity
    });
    logger.info(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    logger.error(`MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

// Graceful shutdown — close connection when the process exits
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  logger.info('MongoDB connection closed due to app termination.');
  process.exit(0);
});

module.exports = connectDB;
