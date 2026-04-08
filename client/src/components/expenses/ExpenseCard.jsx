import { formatCurrency, formatDate, statusClass, capitalise } from '../../utils/formatters';

/**
 * Layer: React Client — Expense Components (Build Step 7)
 * Single expense claim card for the My Claims list.
 */

const ExpenseCard = ({ claim, onClick }) => (
  <article
    className="expense-card"
    onClick={() => onClick && onClick(claim)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onClick && onClick(claim)}
    aria-label={`Claim: ${claim.title}, ${formatCurrency(claim.amount)}, ${claim.status}`}
  >
    <div className="expense-card-header">
      <h3 className="expense-card-title">{claim.title}</h3>
      <span className={statusClass(claim.status)}>{capitalise(claim.status)}</span>
    </div>
    <div className="expense-card-meta">
      <span className="expense-card-amount">{formatCurrency(claim.amount)}</span>
      <span className="expense-card-category">{claim.category?.name || '—'}</span>
      <span className="expense-card-date">{formatDate(claim.createdAt)}</span>
    </div>
    {claim.reviewNote && (
      <p className="expense-card-note">
        <strong>Note:</strong> {claim.reviewNote}
      </p>
    )}
  </article>
);

export default ExpenseCard;
