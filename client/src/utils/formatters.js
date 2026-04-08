/**
 * Layer: React Client — Utils (Build Step 7)
 * Satisfies: Section — client-side formatters.js
 */

/**
 * Formats an ISO date string to a human-readable local date.
 * @param {string} isoString
 * @returns {string} e.g. "March 15, 2024"
 */
export const formatDate = (isoString) => {
  if (!isoString) return '—';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(isoString));
};

/**
 * Formats an ISO date string to date + time.
 * @param {string} isoString
 * @returns {string} e.g. "March 15, 2024 at 3:45 PM"
 */
export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(isoString));
};

/**
 * Formats a number as USD currency.
 * @param {number} amount
 * @returns {string} e.g. "$1,250.00"
 */
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Capitalises the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
export const capitalise = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Returns a CSS class string for a claim status badge.
 * @param {'pending'|'approved'|'rejected'} status
 * @returns {string}
 */
export const statusClass = (status) => {
  const map = {
    pending: 'badge badge--pending',
    approved: 'badge badge--approved',
    rejected: 'badge badge--rejected',
  };
  return map[status] || 'badge';
};
