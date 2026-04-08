'use strict';

const User = require('../models/User');
const Category = require('../models/Category');
const AuditLog = require('../models/AuditLog');
const { logAction } = require('../middleware/auditLogger');

/**
 * Layer: Business Logic / Controller (Build Step 5)
 * Satisfies: Section 8 admin endpoints, A01 Broken Access Control,
 *            A09 Security Logging, Elevation of Privilege (STRIDE)
 *
 * All admin routes are protected by auth + authorize('admin') in the route file.
 * This controller trusts that middleware has already enforced access.
 */

const getUsers = async (req, res, next) => {
  try {
    // toJSON transform removes passwordHash automatically
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: { users } });
  } catch (err) {
    next(err);
  }
};

const updateUserRole = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  try {
    const { role: newRole } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Prevent an admin from accidentally downgrading themselves
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Admins cannot change their own role.',
      });
    }

    const oldRole = user.role;
    user.role = newRole;
    await user.save();

    await logAction({
      userId: req.user.id,
      action: 'ROLE_CHANGED',
      targetModel: 'User',
      targetId: user._id,
      details: { targetEmail: user.email, oldRole, newRole },
      ipAddress: ip,
    });

    return res.status(200).json({ success: true, data: { user } });
  } catch (err) {
    next(err);
  }
};

const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: { categories } });
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  try {
    const { name, description } = req.body;

    const existing = await Category.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Category '${name}' already exists.`,
      });
    }

    const category = await Category.create({ name, description });

    await logAction({
      userId: req.user.id,
      action: 'CATEGORY_CREATED',
      targetModel: 'Category',
      targetId: category._id,
      details: { name, description },
      ipAddress: ip,
    });

    return res.status(201).json({ success: true, data: { category } });
  } catch (err) {
    next(err);
  }
};

const getAuditLogs = async (req, res, next) => {
  try {
    const logs = await AuditLog.find()
      .populate('userId', 'email role')
      .sort({ timestamp: -1 })
      .limit(500); // safety cap to prevent runaway queries

    return res.status(200).json({ success: true, data: { logs } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers, updateUserRole, getCategories, createCategory, getAuditLogs };
