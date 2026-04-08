import { useForm, Controller } from 'react-hook-form';
import { useState } from 'react';
import toast from 'react-hot-toast';
import uploadService from '../../services/uploadService';
import { fileRules } from '../../utils/validators';

/**
 * Layer: React Client — Expense Components (Build Step 7)
 * File input uses Controller from react-hook-form to handle FileList.
 */

const ReceiptUpload = ({ claimId, onSuccess }) => {
  const [isUploading, setIsUploading] = useState(false);
  const { control, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    const file = data.file[0];
    setIsUploading(true);
    try {
      await uploadService.uploadReceipt(claimId, file);
      toast.success('Receipt uploaded successfully!');
      reset();
      if (onSuccess) onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form className="upload-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-group">
        <label htmlFor="receipt-file" className="form-label">
          Upload Receipt <span className="upload-hint">(JPEG, PNG, or PDF · max 5MB)</span>
        </label>
        <Controller
          name="file"
          control={control}
          rules={fileRules}
          render={({ field: { onChange } }) => (
            <input
              id="receipt-file"
              type="file"
              accept=".jpg,.jpeg,.png,.pdf"
              className={`form-file-input ${errors.file ? 'form-input--error' : ''}`}
              onChange={(e) => onChange(e.target.files)}
            />
          )}
        />
        {errors.file && <span className="form-error">{errors.file.message}</span>}
      </div>

      <button
        id="upload-receipt-btn"
        type="submit"
        className="btn btn--secondary"
        disabled={isUploading}
      >
        {isUploading ? 'Uploading…' : 'Upload Receipt'}
      </button>
    </form>
  );
};

export default ReceiptUpload;
