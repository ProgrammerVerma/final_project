'use strict';

const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const logger = require('./logger');

/**
 * Layer: Utils (Build Step 4)
 * Satisfies: Section 7 (fileUtils.js), A05 Security Misconfiguration
 *
 * File system helpers. verifyMimeType uses the file-type package to read
 * the actual magic bytes of a file — not the extension or Content-Type
 * header — and is the authoritative MIME check before a Receipt is saved.
 */

/**
 * Generates a UUID-based safe filename preserving the original extension.
 * @param {string} originalName
 * @returns {string} e.g. "a1b2c3d4-...-uuid.pdf"
 */
const getSafeFilename = (originalName) => {
  const ext = path.extname(originalName).toLowerCase();
  return `${crypto.randomUUID()}${ext}`;
};

/**
 * Deletes a file from disk. Fails silently if the file does not exist.
 * @param {string} filepath Absolute path to the file
 */
const deleteFile = (filepath) => {
  try {
    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }
  } catch (err) {
    logger.warn(`[fileUtils] Could not delete file at ${filepath}: ${err.message}`);
  }
};

/**
 * Reads the actual MIME type from file bytes using magic numbers.
 * This is the real MIME check — extension and Content-Type can be spoofed.
 * @param {string} filepath Absolute path to the file on disk
 * @param {string[]} allowedTypes Array of allowed MIME type strings
 * @returns {Promise<boolean>} true if the file's real MIME is in allowedTypes
 */
const verifyMimeType = async (filepath, allowedTypes) => {
  try {
    // Dynamic import required for file-type (ESM-only package from v19)
    const { fileTypeFromFile } = await import('file-type');
    const result = await fileTypeFromFile(filepath);
    if (!result) return false;
    return allowedTypes.includes(result.mime);
  } catch (err) {
    logger.error(`[fileUtils] MIME verification failed for ${filepath}: ${err.message}`);
    return false;
  }
};

module.exports = { getSafeFilename, deleteFile, verifyMimeType };
