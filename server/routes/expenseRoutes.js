'use strict';

const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const {
  validateCreateClaim,
  validateSearchClaims,
  validateClaimId,
} = require('../middleware/validate');
const {
  createClaim,
  getClaims,
  searchClaims,
  getClaimById,
  getActiveCategories,
} = require('../controllers/expenseController');

/**
 * Layer: Routes (Build Step 6)
 * Mounted at: /api/expenses
 * All routes require JWT auth. Employees create and read their own claims.
 * Managers and admins can also read individual claims (ownership enforced in controller).
 */

// Any authenticated role can fetch active categories (needed for the expense submission form)
router.get('/categories', auth, getActiveCategories);

router.post('/', auth, authorize('employee'), validateCreateClaim, createClaim);
router.get('/', auth, authorize('employee'), getClaims);
router.get('/search', auth, authorize('employee'), validateSearchClaims, searchClaims);
router.get('/:id', auth, authorize('employee', 'manager', 'admin'), validateClaimId, getClaimById);

module.exports = router;
