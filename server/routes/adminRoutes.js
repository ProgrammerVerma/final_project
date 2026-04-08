'use strict';

const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const {
  validateUpdateRole,
  validateCreateCategory,
} = require('../middleware/validate');
const {
  getUsers,
  updateUserRole,
  getCategories,
  createCategory,
  getAuditLogs,
} = require('../controllers/adminController');

/**
 * Layer: Routes (Build Step 6)
 * Mounted at: /api/admin
 * All routes require JWT auth + admin role.
 * Managers and employees are denied by authorize('admin').
 * Elevation of Privilege (STRIDE) mitigated here.
 */

router.get('/users', auth, authorize('admin'), getUsers);
router.patch('/users/:id/role', auth, authorize('admin'), validateUpdateRole, updateUserRole);
router.get('/categories', auth, authorize('admin'), getCategories);
router.post('/categories', auth, authorize('admin'), validateCreateCategory, createCategory);
router.get('/logs', auth, authorize('admin'), getAuditLogs);

module.exports = router;
