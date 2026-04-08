'use strict';

const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const { validateReviewClaim, validateClaimId } = require('../middleware/validate');
const { getPendingClaims, reviewClaim } = require('../controllers/managerController');

/**
 * Layer: Routes (Build Step 6)
 * Mounted at: /api/manager
 * All routes require JWT auth + manager role.
 * Employees cannot access these routes (authorize enforces at middleware layer).
 */

router.get('/claims', auth, authorize('manager', 'admin'), getPendingClaims);
router.patch('/claims/:id', auth, authorize('manager', 'admin'), validateReviewClaim, reviewClaim);

module.exports = router;
