'use strict';

const mongoose = require('mongoose');

/**
 * Layer: Database / Model (Build Step 2)
 * Satisfies: Section 5 (categories collection)
 *
 * Categories are created by admins and referenced by expense claims.
 * Only active categories are offered to employees in the submission form.
 */

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Category name is required.'],
      unique: true,
      trim: true,
      maxlength: [80, 'Category name cannot exceed 80 characters.'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Description cannot exceed 300 characters.'],
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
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

module.exports = mongoose.model('Category', categorySchema);
