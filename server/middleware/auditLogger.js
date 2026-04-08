'use strict';

const AuditLog = require('../models/AuditLog');
const logger = require('../utils/logger');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (auditLogger.js), A09 Security Logging & Monitoring,
 *            Repudiation (STRIDE)
 *
 * logAction() is called EXPLICITLY from controllers — not auto-triggered.
 * This ensures each audit entry has meaningful, controller-level context.
 *
 * Must never throw — if audit logging fails, we log the failure internally
 * but do NOT interrupt the request that triggered it.
 */

/**
 * @param {object} opts
 * @param {string|null}  opts.userId      - ObjectId of the acting user (null for anon events)
 * @param {string}       opts.action      - One of the AuditLog action enum values
 * @param {string|null}  opts.targetModel - Collection name, e.g. 'ExpenseClaim'
 * @param {string|null}  opts.targetId    - ObjectId of the affected document
 * @param {object}       opts.details     - Free-form extra context
 * @param {string|null}  opts.ipAddress   - Requester IP address
 */
const logAction = async ({
  userId = null,
  action,
  targetModel = null,
  targetId = null,
  details = {},
  ipAddress = null,
}) => {
  try {
    await AuditLog.create({
      userId,
      action,
      targetModel,
      targetId,
      details,
      ipAddress,
    });
  } catch (err) {
    // Audit logging failure must not break the main request
    logger.error(`[auditLogger] Failed to write audit log for action '${action}': ${err.message}`);
  }
};

module.exports = { logAction };
