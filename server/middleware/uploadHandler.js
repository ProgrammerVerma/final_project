'use strict';

const path = require('path');
const crypto = require('crypto');
const multer = require('multer');
const { UPLOAD_MAX_SIZE_BYTES, ALLOWED_FILE_TYPES } = require('../config/env');

/**
 * Layer: Middleware Security Layer (Build Step 3)
 * Satisfies: Section 9 (uploadHandler.js), A05 Security Misconfiguration,
 *            Denial of Service (STRIDE — file size limit)
 *
 * Multer configuration with disk storage.
 * Files land in server/uploads/ with a UUID-based filename.
 * The fileFilter only checks the Content-Type MIME from the multipart
 * envelope — this is a first-pass check. The controller must then use
 * fileUtils.verifyMimeType() to inspect actual file bytes (magic numbers)
 * before saving the Receipt document.
 *
 * server/uploads/ must NEVER be served as a static directory.
 * All file access goes through authenticated API endpoints.
 */

const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uuid = crypto.randomUUID();
    cb(null, `${uuid}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  if (ALLOWED_FILE_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    const error = new Error(
      `File type '${file.mimetype}' is not allowed. Accepted: ${ALLOWED_FILE_TYPES.join(', ')}.`
    );
    error.status = 400;
    cb(error, false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: UPLOAD_MAX_SIZE_BYTES, // e.g. 5 * 1024 * 1024 = 5MB
    files: 1,
  },
});

module.exports = { upload, UPLOADS_DIR };
