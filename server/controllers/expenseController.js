'use strict';

const ExpenseClaim = require('../models/ExpenseClaim');
const Category = require('../models/Category');
const { logAction } = require('../middleware/auditLogger');

/**
 * Layer: Business Logic / Controller (Build Step 5)
 * Satisfies: Section 8 expense endpoints, A01 Broken Access Control,
 *            A03 Injection (Mongoose parameterized queries only)
 *
 * Ownership check pattern (A01):
 *   After fetching by ID, verify claim.submittedBy.toString() === req.user.id
 *   If mismatch and role is not manager/admin → 403.
 */

const createClaim = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  try {
    const { title, amount, description, category: categoryId } = req.body;

    // Verify category exists and is active before accepting the claim
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }
    if (!category.isActive) {
      return res.status(400).json({ success: false, message: 'Selected category is not active.' });
    }

    const claim = await ExpenseClaim.create({
      title,
      amount,
      description,
      category: categoryId,
      submittedBy: req.user.id,
    });

    await logAction({
      userId: req.user.id,
      action: 'CLAIM_CREATED',
      targetModel: 'ExpenseClaim',
      targetId: claim._id,
      details: { title, amount, category: categoryId },
      ipAddress: ip,
    });

    return res.status(201).json({ success: true, data: { claim } });
  } catch (err) {
    next(err);
  }
};

const getClaims = async (req, res, next) => {
  try {
    // A01: only return claims belonging to the authenticated user
    const claims = await ExpenseClaim.find({ submittedBy: req.user.id })
      .populate('category', 'name description')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: { claims } });
  } catch (err) {
    next(err);
  }
};

const searchClaims = async (req, res, next) => {
  try {
    const { status, category, dateFrom, dateTo } = req.query;

    // A01: always scope to the current user first
    const filter = { submittedBy: req.user.id };

    // A03: query params are validated by validate.js before reaching here.
    // Mongoose query builder is used — no raw string concatenation.
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo)   filter.createdAt.$lte = new Date(dateTo);
    }

    const claims = await ExpenseClaim.find(filter)
      .populate('category', 'name description')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: { claims } });
  } catch (err) {
    next(err);
  }
};

const getClaimById = async (req, res, next) => {
  try {
    const claim = await ExpenseClaim.findById(req.params.id)
      .populate('category', 'name description')
      .populate('submittedBy', 'email role')
      .populate('reviewedBy', 'email role');

    if (!claim) {
      return res.status(404).json({ success: false, message: 'Claim not found.' });
    }

    // A01: Ownership check — employees can only view their own claims
    const isOwner = claim.submittedBy._id.toString() === req.user.id;
    const isPrivileged = ['manager', 'admin'].includes(req.user.role);

    if (!isOwner && !isPrivileged) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have access to this claim.',
      });
    }

    return res.status(200).json({ success: true, data: { claim } });
  } catch (err) {
    next(err);
  }
};

const getActiveCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ name: 1 });
    return res.status(200).json({ success: true, data: { categories } });
  } catch (err) {
    next(err);
  }
};

module.exports = { createClaim, getClaims, searchClaims, getClaimById, getActiveCategories };
