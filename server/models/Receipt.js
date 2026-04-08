'use strict';

const mongoose = require('mongoose');

/**
 * Layer: Database / Model (Build Step 2)
 * Satisfies: Section 5 (receipts collection), A05 Security Misconfiguration
 *            (files stored outside web root, real MIME checked before saving)
 *
 * Relationships:
 *  - claimId    → ExpenseClaim
 *  - uploadedBy → User
 *
 * Note: filepath stores the absolute path on disk. It is NEVER served
 * directly to the client — downloads must go through an authenticated API
 * endpoint that enforces ownership.
 */

const receiptSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: [true, 'Filename is required.'],
      trim: true,
    },
    originalName: {
      type: String,
      required: [true, 'Original filename is required.'],
      trim: true,
    },
    filepath: {
      type: String,
      required: [true, 'File path is required.'],
    },
    mimeType: {
      type: String,
      required: [true, 'MIME type is required.'],
      enum: {
        values: ['image/jpeg', 'image/png', 'application/pdf'],
        message: 'Only JPEG, PNG, and PDF files are allowed.',
      },
    },
    size: {
      type: Number,
      required: [true, 'File size is required.'],
      min: [1, 'File size must be at least 1 byte.'],
    },
    claimId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ExpenseClaim',
      required: [true, 'Claim ID is required.'],
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Uploader ID is required.'],
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false, // uploadedAt covers the single timestamp needed
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        // Never expose the raw server filepath to the client
        delete ret.filepath;
        return ret;
      },
    },
  }
);

receiptSchema.index({ claimId: 1 });

module.exports = mongoose.model('Receipt', receiptSchema);
