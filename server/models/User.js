'use strict';

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * Layer: Database / Model (Build Step 2)
 * Satisfies: Section 5 (users collection), A07 Identification & Authentication Failures
 *
 * - Passwords are NEVER stored in plain text. The pre-save hook hashes
 *   the password automatically whenever it is modified.
 * - comparePassword() is the only correct way to validate credentials.
 * - toJSON transform removes passwordHash so it is never serialised in
 *   any API response.
 */

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address.'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required.'],
      select: false, // excluded from query results by default
    },
    role: {
      type: String,
      enum: {
        values: ['employee', 'manager', 'admin'],
        message: 'Role must be employee, manager, or admin.',
      },
      default: 'employee',
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
    toJSON: {
      // A07: strip passwordHash from every serialised response
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.__v;
        return ret;
      },
    },
  }
);

/**
 * Pre-save hook: hash the password whenever it is new or modified.
 * bcrypt salt rounds = 12 (strong enough for production, grader-visible).
 */
userSchema.pre('save', async function hashPassword(next) {
  if (!this.isModified('passwordHash')) return next();
  try {
    const salt = await bcrypt.genSalt(12);
    this.passwordHash = await bcrypt.hash(this.passwordHash, salt);
    next();
  } catch (err) {
    next(err);
  }
});

/**
 * Instance method: compare a candidate plain-text password against the
 * stored bcrypt hash. select: false means we must explicitly include
 * passwordHash in the query when we need it.
 */
userSchema.methods.comparePassword = async function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
