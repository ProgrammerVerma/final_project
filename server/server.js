'use strict';

/**
 * Layer: Frontend Entry Point (Build Step 1)
 * Satisfies: Section 4 (server.js), A05 Security Misconfiguration
 *
 * Wires the entire server together. Contains zero business logic.
 * Order matters: env → db → app → global middleware → routes → error handler → listen.
 */

const { PORT, NODE_ENV } = require('./config/env'); // Step 1: load env first
const connectDB = require('./config/db');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorHandler');

// Route files
const authRoutes = require('./routes/authRoutes');
const expenseRoutes = require('./routes/expenseRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const managerRoutes = require('./routes/managerRoutes');
const adminRoutes = require('./routes/adminRoutes');

const bootstrap = async () => {
  // Step 2: Connect to MongoDB before accepting requests
  await connectDB();

  // Step 3: Create Express application
  const app = express();

  // Step 4: Global middleware
  // A05 — CORS restricted to the known frontend origin only
  app.use(
    cors({
      origin: 'http://localhost:5173',
      methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    })
  );

  // Parse incoming JSON bodies
  app.use(express.json());

  // HTTP request logging (dev format in development, combined in production)
  app.use(morgan(NODE_ENV === 'development' ? 'dev' : 'combined'));

  // Step 5: Mount route modules
  app.use('/api/auth', authRoutes);
  app.use('/api/expenses', expenseRoutes);
  app.use('/api/upload', uploadRoutes);
  app.use('/api/manager', managerRoutes);
  app.use('/api/admin', adminRoutes);

  // Catch-all for unknown routes — must come after real routes
  app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' });
  });

  // Step 6: Global error handler — must be last
  app.use(errorHandler);

  // Step 7: Start the server
  app.listen(PORT, () => {
    logger.info(`Server running in ${NODE_ENV} mode on port ${PORT}`);
  });
};

bootstrap().catch((err) => {
  logger.error(`Fatal startup error: ${err.message}`);
  process.exit(1);
});
