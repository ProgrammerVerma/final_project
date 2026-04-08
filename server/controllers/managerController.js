'use strict';

const ExpenseClaim = require('../models/ExpenseClaim');
const { logAction } = require('../middleware/auditLogger');

/**
 * Layer: Business Logic / Controller (Build Step 5)
 * Satisfies: Section 8 (GET /api/manager/claims, PATCH /api/manager/claims/:id)
 *            A01 Broken Access Control, Repudiation (STRIDE — reviewedBy always recorded)
 *
 * Managers can view all pending claims and approve or reject them.
 * Every decision is audit-logged with the manager's userId and timestamp,
 * addressing the Repudiation STRIDE threat.
 */

const getPendingClaims = async (req, res, next) => {
  try {
    const claims = await ExpenseClaim.find({ status: 'pending' })
      .populate('submittedBy', 'email role')
      .populate('category', 'name description')
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: { claims } });
  } catch (err) {
    next(err);
  }
};

const reviewClaim = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
  try {
    const { action, reviewNote } = req.body;
    const claim = await ExpenseClaim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({ success: false, message: 'Claim not found.' });
    }

    if (claim.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Claim has already been ${claim.status}. Only pending claims can be reviewed.`,
      });
    }

    const newStatus = action === 'approve' ? 'approved' : 'rejected';
    const auditAction = action === 'approve' ? 'CLAIM_APPROVED' : 'CLAIM_REJECTED';

    claim.status = newStatus;
    claim.reviewedBy = req.user.id;
    claim.reviewNote = reviewNote || '';
    await claim.save();

    // Repudiation mitigation: manager's userId is always recorded
    await logAction({
      userId: req.user.id,
      action: auditAction,
      targetModel: 'ExpenseClaim',
      targetId: claim._id,
      details: {
        newStatus,
        reviewNote: reviewNote || '',
        submittedBy: claim.submittedBy,
      },
      ipAddress: ip,
    });

    return res.status(200).json({ success: true, data: { claim } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPendingClaims, reviewClaim };
