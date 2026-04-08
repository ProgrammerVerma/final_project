import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import ExpenseCard from './ExpenseCard';

/**
 * Layer: React Client — Expense Components (Build Step 7)
 */

const ExpenseList = ({ claims, loading, error, onCardClick }) => {
  if (loading) return <LoadingSpinner message="Loading claims…" />;
  if (error) return <ErrorMessage message={error} />;
  if (!claims || claims.length === 0) {
    return (
      <div className="empty-state">
        <p>No expense claims found.</p>
      </div>
    );
  }

  return (
    <div className="expense-list" aria-label="Expense claims">
      {claims.map((claim) => (
        <ExpenseCard key={claim._id} claim={claim} onClick={onCardClick} />
      ))}
    </div>
  );
};

export default ExpenseList;
