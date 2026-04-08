import { formatCurrency, formatDate, formatDateTime, capitalise, statusClass } from '../../utils/formatters';

/**
 * Layer: React Client — Manager Components (Build Step 7)
 * Read-only detail view of a single claim (used inside the review modal).
 */

const ClaimDetail = ({ claim }) => (
  <div className="claim-detail">
    <div className="claim-detail-row">
      <span className="claim-detail-label">Amount</span>
      <span className="claim-detail-value">{formatCurrency(claim.amount)}</span>
    </div>
    <div className="claim-detail-row">
      <span className="claim-detail-label">Category</span>
      <span className="claim-detail-value">{claim.category?.name || '—'}</span>
    </div>
    <div className="claim-detail-row">
      <span className="claim-detail-label">Submitted by</span>
      <span className="claim-detail-value">{claim.submittedBy?.email || '—'}</span>
    </div>
    <div className="claim-detail-row">
      <span className="claim-detail-label">Submitted</span>
      <span className="claim-detail-value">{formatDateTime(claim.createdAt)}</span>
    </div>
    <div className="claim-detail-row">
      <span className="claim-detail-label">Status</span>
      <span className={statusClass(claim.status)}>{capitalise(claim.status)}</span>
    </div>
    {claim.description && (
      <div className="claim-detail-description">
        <span className="claim-detail-label">Description</span>
        <p>{claim.description}</p>
      </div>
    )}
  </div>
);

export default ClaimDetail;
