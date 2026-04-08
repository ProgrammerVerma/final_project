'use strict';

const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { authorize } = require('../middleware/authorize');
const { validateUploadClaimId } = require('../middleware/validate');
const { upload } = require('../middleware/uploadHandler');
const { uploadReceipt } = require('../controllers/uploadController');

/**
 * Layer: Routes (Build Step 6)
 * Mounted at: /api/upload
 * Only employees can upload receipts. Multer runs before the controller.
 * Multer errors (LIMIT_FILE_SIZE, LIMIT_UNEXPECTED_FILE) bubble to errorHandler.
 */

router.post(
  '/:claimId',
  auth,
  authorize('employee'),
  validateUploadClaimId,
  upload.single('receipt'),
  uploadReceipt
);

module.exports = router;
