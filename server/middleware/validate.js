'use strict';

const { body, query, param, validationResult } = require('express-validator');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (validate.js), A03 Injection
 *
 * Named validation rule arrays for each route. Every array ends with
 * checkValidationResult which reads express-validator's result and — if there
 * are any errors — responds with 422 and a structured errors array before the
 * controller is ever invoked.
 *
 * Server-side validation is the authoritative enforcement layer.
 * Client-side is convenience only.
 */

/**
 * Reads validation results and responds 422 if any rules failed.
 * Must be the LAST element in every validation array.
 */
const checkValidationResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      errors: errors.array().map((e) => ({
        field: e.path,
        message: e.msg,
      })),
    });
  }
  next();
};

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

const validateLogin = [
  body('email')
    .isEmail()
    .withMessage('A valid email address is required.')
    .normalizeEmail(),
  body('password')
    .isString()
    .notEmpty()
    .withMessage('Password is required.')
    .isLength({ max: 128 })
    .withMessage('Password must not exceed 128 characters.'),
  checkValidationResult,
];

// ---------------------------------------------------------------------------
// Expenses
// ---------------------------------------------------------------------------

const validateCreateClaim = [
  body('title')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Title is required.')
    .isLength({ max: 120 })
    .withMessage('Title cannot exceed 120 characters.'),
  body('amount')
    .isFloat({ gt: 0 })
    .withMessage('Amount must be a positive number.'),
  body('description')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters.'),
  body('category')
    .isMongoId()
    .withMessage('A valid category ID is required.'),
  checkValidationResult,
];

const validateSearchClaims = [
  query('status')
    .optional()
    .isIn(['pending', 'approved', 'rejected'])
    .withMessage('Status must be pending, approved, or rejected.'),
  query('category')
    .optional()
    .isMongoId()
    .withMessage('Category must be a valid MongoDB ID.'),
  query('dateFrom')
    .optional()
    .isISO8601()
    .withMessage('dateFrom must be a valid ISO 8601 date.'),
  query('dateTo')
    .optional()
    .isISO8601()
    .withMessage('dateTo must be a valid ISO 8601 date.'),
  checkValidationResult,
];

const validateClaimId = [
  param('id')
    .isMongoId()
    .withMessage('Claim ID must be a valid MongoDB ObjectId.'),
  checkValidationResult,
];

// ---------------------------------------------------------------------------
// Manager
// ---------------------------------------------------------------------------

const validateReviewClaim = [
  param('id')
    .isMongoId()
    .withMessage('Claim ID must be a valid MongoDB ObjectId.'),
  body('action')
    .isIn(['approve', 'reject'])
    .withMessage('Action must be approve or reject.'),
  body('reviewNote')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Review note cannot exceed 500 characters.'),
  checkValidationResult,
];

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

const validateUpdateRole = [
  param('id')
    .isMongoId()
    .withMessage('User ID must be a valid MongoDB ObjectId.'),
  body('role')
    .isIn(['employee', 'manager', 'admin'])
    .withMessage('Role must be employee, manager, or admin.'),
  checkValidationResult,
];

const validateCreateCategory = [
  body('name')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Category name is required.')
    .isLength({ max: 80 })
    .withMessage('Category name cannot exceed 80 characters.'),
  body('description')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 300 })
    .withMessage('Description cannot exceed 300 characters.'),
  checkValidationResult,
];

// ---------------------------------------------------------------------------
// Upload
// ---------------------------------------------------------------------------

const validateUploadClaimId = [
  param('claimId')
    .isMongoId()
    .withMessage('Claim ID must be a valid MongoDB ObjectId.'),
  checkValidationResult,
];

module.exports = {
  checkValidationResult,
  validateLogin,
  validateCreateClaim,
  validateSearchClaims,
  validateClaimId,
  validateReviewClaim,
  validateUpdateRole,
  validateCreateCategory,
  validateUploadClaimId,
};
