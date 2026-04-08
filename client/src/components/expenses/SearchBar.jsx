import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import expenseService from '../../services/expenseService';

/**
 * Layer: React Client — Expense Components (Build Step 7)
 * Search/filter bar for the My Claims page.
 * Satisfies: Section 4 (search form threat surface)
 */

const SearchBar = ({ onSearch, onReset }) => {
  const [categories, setCategories] = useState([]);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    expenseService.getCategories()
      .then(({ data }) => setCategories(data.categories.filter((c) => c.isActive)))
      .catch(() => {});
  }, []);

  const onSubmit = (data) => {
    const params = {};
    if (data.status) params.status = data.status;
    if (data.category) params.category = data.category;
    if (data.dateFrom) params.dateFrom = data.dateFrom;
    if (data.dateTo) params.dateTo = data.dateTo;
    onSearch(params);
  };

  const handleReset = () => {
    reset();
    if (onReset) onReset();
  };

  return (
    <form
      className="search-bar"
      onSubmit={handleSubmit(onSubmit)}
      role="search"
      aria-label="Filter expense claims"
    >
      <select id="search-status" className="form-select search-select" {...register('status')}>
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>

      <select id="search-category" className="form-select search-select" {...register('category')}>
        <option value="">All categories</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat._id}>{cat.name}</option>
        ))}
      </select>

      <div className="search-date-range">
        <input
          id="search-date-from"
          type="date"
          className="form-input"
          {...register('dateFrom')}
          aria-label="From date"
        />
        <span className="search-date-sep">to</span>
        <input
          id="search-date-to"
          type="date"
          className="form-input"
          {...register('dateTo')}
          aria-label="To date"
        />
      </div>

      <div className="search-actions">
        <button id="search-btn" type="submit" className="btn btn--primary">Search</button>
        <button id="search-reset-btn" type="button" className="btn btn--ghost" onClick={handleReset}>Reset</button>
      </div>
    </form>
  );
};

export default SearchBar;
