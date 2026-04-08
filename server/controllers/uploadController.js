'use strict';

const path = require('path');
const ExpenseClaim = require('../models/ExpenseClaim');
const Receipt = require('../models/Receipt');
const { logAction } = require('../middleware/auditLogger');
const { deleteFile, verifyMimeType } = require('../utils/fileUtils');
const { ALLOWED_FILE_TYPES, UPLOAD_MAX_SIZE_BYTES } = require('../config/env');
const { UPLOADS_DIR } = require('../middleware/uploadHandler');

/**
 * Layer: Business Logic / Controller (Build Step 5)
 * Satisfies: Section 8 (POST /api/upload/:claimId), A05 Security Misconfiguration,
 *            Denial of Service (STRIDE — 5MB size limit enforced in multer)
 *
 * Two-phase MIME verification:
 *  Phase 1 (multer fileFilter) — checks Content-Type from multipart envelope
 *  Phase 2 (here)             — reads actual magic bytes via file-type package
 *
 * If phase 2 fails, the file is deleted from disk and the upload is rejected.
 */

const uploadReceipt = async (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';

  // multer has already saved the file to disk at this point
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded.' });
  }

  const filePath = req.file.path;

  try {
    const { claimId } = req.params;

    // Verify the claim exists and the user owns it
    const claim = await ExpenseClaim.findById(claimId);
    if (!claim) {
      deleteFile(filePath);
      return res.status(404).json({ success: false, message: 'Claim not found.' });
    }

    if (claim.submittedBy.toString() !== req.user.id) {
      deleteFile(filePath);
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only upload receipts for your own claims.',
      });
    }

    // Only allow receipt uploads for pending claims
    if (claim.status !== 'pending') {
      deleteFile(filePath);
      return res.status(400).json({
        success: false,
        message: 'Receipts can only be uploaded for pending claims.',
      });
    }

    // Phase 2 MIME verification — magic bytes, not extension or Content-Type
    const isValidMime = await verifyMimeType(filePath, ALLOWED_FILE_TYPES);
    if (!isValidMime) {
      deleteFile(filePath);
      return res.status(400).json({
        success: false,
        message: `File content does not match an allowed type. Accepted: ${ALLOWED_FILE_TYPES.join(', ')}.`,
      });
    }

    const receipt = await Receipt.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      filepath: filePath,
      mimeType: req.file.mimetype,
      size: req.file.size,
      claimId,
      uploadedBy: req.user.id,
    });

    await logAction({
      userId: req.user.id,
      action: 'RECEIPT_UPLOADED',
      targetModel: 'Receipt',
      targetId: receipt._id,
      details: {
        claimId,
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
      },
      ipAddress: ip,
    });

    return res.status(201).json({ success: true, data: { receipt } });
  } catch (err) {
    // If anything goes wrong after multer saved the file, delete it
    deleteFile(filePath);
    next(err);
  }
};

module.exports = { uploadReceipt };
