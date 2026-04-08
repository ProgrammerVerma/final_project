'use strict';

const User = require('../models/User');
const { generateToken } = require('../utils/tokenUtils');
const { logAction } = require('../middleware/auditLogger');
const logger = require('../utils/logger');

/**
 * Layer: Business Logic / Controller (Build Step 5)
 * Satisfies: Section 8 (POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me)
 *            A07 Identification & Authentication Failures, A09 Logging
 *
 * login  — validates credentials, generates JWT, logs success or failure
 * logout — stateless JWT logout; client drops token; action is logged
 * me     — returns authenticated user from req.user (token already verified by auth middleware)
 */

const login = async (req, res, next) => {
  const { email, password } = req.body;
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';

  try {
    // Must explicitly select passwordHash because it has select: false in schema
    const user = await User.findOne({ email }).select('+passwordHash');

    if (!user) {
      // Log failed attempt with null userId (user may not exist)
      await logAction({
        userId: null,
        action: 'LOGIN_FAILED',
        targetModel: 'User',
        targetId: null,
        details: { email, reason: 'User not found' },
        ipAddress: ip,
      });
      // Return generic message — do not reveal whether email exists
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      await logAction({
        userId: user._id,
        action: 'LOGIN_FAILED',
        targetModel: 'User',
        targetId: user._id,
        details: { email, reason: 'Incorrect password' },
        ipAddress: ip,
      });
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const token = generateToken({
      id: user._id.toString(),
      email: user.email,
      role: user.role,
    });

    await logAction({
      userId: user._id,
      action: 'LOGIN_SUCCESS',
      targetModel: 'User',
      targetId: user._id,
      details: { email },
      ipAddress: ip,
    });

    // toJSON transform removes passwordHash automatically
    return res.status(200).json({
      success: true,
      data: {
        token,
        user: user.toJSON(),
      },
    });
  } catch (err) {
    next(err);
  }
};

const logout = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  try {
    await logAction({
      userId: req.user.id,
      action: 'LOGOUT',
      targetModel: 'User',
      targetId: req.user.id,
      details: { email: req.user.email },
      ipAddress: ip,
    });

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/auth/me — used by AuthContext on mount to validate stored tokens
 * and restore the session. auth middleware has already verified the token.
 */
const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    return res.status(200).json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
};

module.exports = { login, logout, me };
