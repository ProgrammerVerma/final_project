'use strict';

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (authorize.js), A01 Broken Access Control,
 *            A09 Elevation of Privilege (STRIDE)
 *
 * Factory function — returns an Express middleware that checks whether
 * req.user.role is in the allowed roles list. Must always be applied AFTER
 * auth middleware because it depends on req.user being set.
 *
 * Usage:  router.get('/admin/users', auth, authorize('admin'), controller)
 *         router.patch('/manager/claims/:id', auth, authorize('manager', 'admin'), ...)
 */

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You do not have permission to perform this action.',
      });
    }
    next();
  };
};

module.exports = { authorize };
