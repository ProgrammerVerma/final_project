'use strict';

const mongoose = require('mongoose');

/**
 * Layer: Database / Model (Build Step 2)
 * Satisfies: Section 5 (expenseclaims collection), A01 Broken Access Control,
 *            A03 Injection (typed schema prevents arbitrary field injection)
 *
 * Relationships:
 *  - submittedBy → User (who created the claim)
 *  - reviewedBy  → User (manager who approved/rejected)
 *  - category    → Category
 */

const expenseClaimSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters.'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required.'],
      min: [0.01, 'Amount must be greater than zero.'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters.'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required.'],
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'approved', 'rejected'],
        message: 'Status must be pending, approved, or rejected.',
      },
      default: 'pending',
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    reviewNote: {
      type: String,
      trim: true,
      maxlength: [500, 'Review note cannot exceed 500 characters.'],
      default: '',
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Index for efficient per-user queries (A01: ownership enforcement at query level)
expenseClaimSchema.index({ submittedBy: 1, status: 1 });
expenseClaimSchema.index({ submittedBy: 1, createdAt: -1 });

module.exports = mongoose.model('ExpenseClaim', expenseClaimSchema);
