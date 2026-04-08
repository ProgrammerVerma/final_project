import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import managerService from '../../services/managerService';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import { formatCurrency, formatDate, capitalise } from '../../utils/formatters';
import ClaimDetail from './ClaimDetail';
import Modal from '../shared/Modal';

/**
 * Layer: React Client — Manager Components (Build Step 7)
 * Satisfies: Section 4 (admin/manager panel threat surface)
 */

const ClaimReview = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reviewNote, setReviewNote] = useState('');
  const [processing, setProcessing] = useState(false);

  const fetchClaims = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await managerService.getPendingClaims();
      setClaims(data.claims);
    } catch {
      setError('Failed to load pending claims.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchClaims(); }, []);

  const openModal = (claim) => {
    setSelectedClaim(claim);
    setReviewNote('');
    setIsModalOpen(true);
  };

  const handleAction = async (action) => {
    if (!selectedClaim) return;
    setProcessing(true);
    try {
      await managerService.reviewClaim(selectedClaim._id, action, reviewNote);
      toast.success(`Claim ${action === 'approve' ? 'approved' : 'rejected'} successfully.`);
      setIsModalOpen(false);
      setSelectedClaim(null);
      fetchClaims();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Action failed.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading pending claims…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="claim-review">
      <h2 className="section-title">Pending Claims ({claims.length})</h2>

      {claims.length === 0 ? (
        <div className="empty-state"><p>No pending claims to review.</p></div>
      ) : (
        <div className="claim-review-list">
          {claims.map((claim) => (
            <div key={claim._id} className="claim-review-item">
              <div className="claim-review-info">
                <strong>{claim.title}</strong>
                <span>{formatCurrency(claim.amount)}</span>
                <span>{claim.category?.name}</span>
                <span className="claim-review-submitter">{claim.submittedBy?.email}</span>
                <span>{formatDate(claim.createdAt)}</span>
              </div>
              <button
                id={`review-claim-${claim._id}`}
                className="btn btn--primary btn--sm"
                onClick={() => openModal(claim)}
              >
                Review
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Review: ${selectedClaim?.title}`}
      >
        {selectedClaim && <ClaimDetail claim={selectedClaim} />}
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label htmlFor="review-note" className="form-label">Review Note (optional)</label>
          <textarea
            id="review-note"
            className="form-textarea"
            rows={3}
            value={reviewNote}
            onChange={(e) => setReviewNote(e.target.value)}
            maxLength={500}
            placeholder="Reason for approval or rejection…"
          />
        </div>
        <div className="modal-actions">
          <button
            id="approve-claim-btn"
            className="btn btn--success"
            onClick={() => handleAction('approve')}
            disabled={processing}
          >
            {processing ? 'Processing…' : '✅ Approve'}
          </button>
          <button
            id="reject-claim-btn"
            className="btn btn--danger"
            onClick={() => handleAction('reject')}
            disabled={processing}
          >
            {processing ? 'Processing…' : '❌ Reject'}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ClaimReview;
