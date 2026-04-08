/**
 * Layer: React Client — Utils (Build Step 7)
 * Satisfies: Section — client-side validators.js
 *
 * Client-side validation rules for react-hook-form.
 * These are UX helpers only. The server enforces every rule authoritatively.
 */

export const emailRules = {
  required: 'Email is required.',
  pattern: {
    value: /^\S+@\S+\.\S+$/,
    message: 'Please enter a valid email address.',
  },
};

export const passwordRules = {
  required: 'Password is required.',
  minLength: {
    value: 6,
    message: 'Password must be at least 6 characters.',
  },
  maxLength: {
    value: 128,
    message: 'Password cannot exceed 128 characters.',
  },
};

export const titleRules = {
  required: 'Title is required.',
  maxLength: {
    value: 120,
    message: 'Title cannot exceed 120 characters.',
  },
};

export const amountRules = {
  required: 'Amount is required.',
  min: {
    value: 0.01,
    message: 'Amount must be greater than zero.',
  },
};

export const categoryRules = {
  required: 'Please select a category.',
};

export const roleRules = {
  required: 'Please select a role.',
};

export const categoryNameRules = {
  required: 'Category name is required.',
  maxLength: {
    value: 80,
    message: 'Name cannot exceed 80 characters.',
  },
};

export const reviewActionRules = {
  required: 'Please select an action.',
};

export const fileRules = {
  required: 'Please select a file.',
  validate: {
    type: (fileList) => {
      if (!fileList || fileList.length === 0) return true;
      const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
      return allowed.includes(fileList[0].type) || 'Only JPEG, PNG, and PDF files are allowed.';
    },
    size: (fileList) => {
      if (!fileList || fileList.length === 0) return true;
      return fileList[0].size <= 5 * 1024 * 1024 || 'File must not exceed 5MB.';
    },
  },
};
