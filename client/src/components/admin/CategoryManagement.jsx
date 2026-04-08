import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import adminService from '../../services/adminService';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import { formatDate } from '../../utils/formatters';
import { categoryNameRules } from '../../utils/validators';

/**
 * Layer: React Client — Admin Components (Build Step 7)
 */

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const fetchCategories = async () => {
    try {
      const { data } = await adminService.getCategories();
      setCategories(data.categories);
    } catch {
      setError('Failed to load categories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  const onSubmit = async (data) => {
    try {
      await adminService.createCategory(data);
      toast.success(`Category '${data.name}' created.`);
      reset();
      setIsAdding(false);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create category.');
    }
  };

  if (loading) return <LoadingSpinner message="Loading categories…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="category-management">
      <div className="section-header">
        <h2 className="section-title">Categories ({categories.length})</h2>
        <button
          id="add-category-btn"
          className="btn btn--primary btn--sm"
          onClick={() => setIsAdding(!isAdding)}
        >
          {isAdding ? 'Cancel' : '+ Add Category'}
        </button>
      </div>

      {isAdding && (
        <form className="add-category-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-group">
            <label htmlFor="cat-name" className="form-label">Name</label>
            <input
              id="cat-name"
              type="text"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              {...register('name', categoryNameRules)}
            />
            {errors.name && <span className="form-error">{errors.name.message}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="cat-desc" className="form-label">Description</label>
            <input
              id="cat-desc"
              type="text"
              className="form-input"
              {...register('description', { maxLength: { value: 300, message: 'Max 300 characters.' } })}
            />
          </div>
          <button id="save-category-btn" type="submit" className="btn btn--primary">
            Save Category
          </button>
        </form>
      )}

      <div className="table-wrapper">
        <table className="data-table" aria-label="Categories list">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Active</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat._id}>
                <td>{cat.name}</td>
                <td>{cat.description || '—'}</td>
                <td>{cat.isActive ? '✅' : '❌'}</td>
                <td>{formatDate(cat.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryManagement;
