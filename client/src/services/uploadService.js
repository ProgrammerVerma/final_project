import api from './api';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/uploadService.js)
 * Sends file as FormData. The field name 'receipt' must match multer's
 * upload.single('receipt') in uploadRoutes.js.
 */

const uploadReceipt = async (claimId, file) => {
  const formData = new FormData();
  formData.append('receipt', file);

  const response = await api.post(`/upload/${claimId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export default { uploadReceipt };
