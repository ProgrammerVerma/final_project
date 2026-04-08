import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import expenseService from '../../services/expenseService';
import { titleRules, amountRules, categoryRules } from '../../utils/validators';

/**
 * Layer: React Client — Expense Components (Build Step 7)
 */

const ExpenseForm = ({ onSuccess }) => {
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  useEffect(() => {
    expenseService.getCategories().then(({ data }) => {
      setCategories(data.categories.filter((c) => c.isActive));
    }).catch(() => toast.error('Failed to load categories.'));
  }, []);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await expenseService.createClaim({
        title: data.title,
        amount: parseFloat(data.amount),
        description: data.description,
        category: data.category,
      });
      toast.success('Expense claim submitted successfully!');
      reset();
      if (onSuccess) onSuccess();
    } catch (err) {
      const msg = err.response?.data?.message || 'Submission failed.';
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-group">
        <label htmlFor="title" className="form-label">Title</label>
        <input
          id="title"
          type="text"
          className={`form-input ${errors.title ? 'form-input--error' : ''}`}
          placeholder="e.g. Team lunch, Conference registration"
          {...register('title', titleRules)}
        />
        {errors.title && <span className="form-error">{errors.title.message}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="amount" className="form-label">Amount (USD)</label>
        <input
          id="amount"
          type="number"
          step="0.01"
          min="0.01"
          className={`form-input ${errors.amount ? 'form-input--error' : ''}`}
          placeholder="0.00"
          {...register('amount', amountRules)}
        />
        {errors.amount && <span className="form-error">{errors.amount.message}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="category" className="form-label">Category</label>
        <select
          id="category"
          className={`form-select ${errors.category ? 'form-input--error' : ''}`}
          {...register('category', categoryRules)}
        >
          <option value="">Select a category…</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>{cat.name}</option>
          ))}
        </select>
        {errors.category && <span className="form-error">{errors.category.message}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">Description <span className="optional">(optional)</span></label>
        <textarea
          id="description"
          className="form-textarea"
          rows={3}
          placeholder="Additional details about this expense…"
          {...register('description', { maxLength: { value: 1000, message: 'Max 1000 characters.' } })}
        />
        {errors.description && <span className="form-error">{errors.description.message}</span>}
      </div>

      <button
        id="submit-expense-btn"
        type="submit"
        className="btn btn--primary"
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Submitting…' : 'Submit Claim'}
      </button>
    </form>
  );
};

export default ExpenseForm;
