'use strict';

const mongoose = require('mongoose');

/**
 * Layer: Database / Model (Build Step 2)
 * Satisfies: Section 5 (auditlogs collection), A09 Security Logging & Monitoring
 *
 * Audit logs are write-once — no updatedAt, no delete API. Every key security
 * event is recorded here. Logs are surfaced to admins via GET /api/admin/logs.
 *
 * Recognised action strings (enforced via enum):
 *   LOGIN_SUCCESS, LOGIN_FAILED, LOGOUT,
 *   CLAIM_CREATED, CLAIM_APPROVED, CLAIM_REJECTED,
 *   RECEIPT_UPLOADED, ROLE_CHANGED, CATEGORY_CREATED
 */

const AUDIT_ACTIONS = [
  'LOGIN_SUCCESS',
  'LOGIN_FAILED',
  'LOGOUT',
  'CLAIM_CREATED',
  'CLAIM_APPROVED',
  'CLAIM_REJECTED',
  'RECEIPT_UPLOADED',
  'ROLE_CHANGED',
  'CATEGORY_CREATED',
];

const auditLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null, // null for anonymous events (e.g. failed login with unknown email)
    },
    action: {
      type: String,
      required: [true, 'Audit action is required.'],
      enum: {
        values: AUDIT_ACTIONS,
        message: `Action must be one of: ${AUDIT_ACTIONS.join(', ')}.`,
      },
    },
    targetModel: {
      type: String,
      trim: true,
      default: null,
      // e.g. 'ExpenseClaim', 'User', 'Category'
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
      // Free-form object for extra context (e.g. { oldRole: 'employee', newRole: 'manager' })
    },
    ipAddress: {
      type: String,
      trim: true,
      default: null,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // timestamp field above is the single write time
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Fast lookup for admin log viewer — most recent first
auditLogSchema.index({ timestamp: -1 });
// Useful for investigating a specific user's activity
auditLogSchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('AuditLog', auditLogSchema);
