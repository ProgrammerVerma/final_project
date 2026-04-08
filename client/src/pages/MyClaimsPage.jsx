import { useEffect, useState } from 'react';
import useExpenses from '../hooks/useExpenses';
import ExpenseList from '../components/expenses/ExpenseList';
import SearchBar from '../components/expenses/SearchBar';
import ReceiptUpload from '../components/expenses/ReceiptUpload';
import Modal from '../components/shared/Modal';
import { formatCurrency, formatDate, capitalise, statusClass } from '../utils/formatters';

/**
 * Layer: React Client — Pages (Build Step 7)
 * Satisfies: Section 4 (search form threat surface)
 */

const MyClaimsPage = () => {
  const { claims, loading, error, fetchClaims, searchClaims } = useExpenses();
  const [selectedClaim, setSelectedClaim] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => { fetchClaims(); }, [fetchClaims]);

  const handleCardClick = (claim) => {
    setSelectedClaim(claim);
    setIsModalOpen(true);
  };

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">My Claims</h2>
      </div>

      <SearchBar
        onSearch={searchClaims}
        onReset={fetchClaims}
      />

      <div className="page-content">
        <ExpenseList
          claims={claims}
          loading={loading}
          error={error}
          onCardClick={handleCardClick}
        />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedClaim?.title || 'Claim Detail'}
      >
        {selectedClaim && (
          <div className="claim-modal-content">
            <p><strong>Amount:</strong> {formatCurrency(selectedClaim.amount)}</p>
            <p><strong>Category:</strong> {selectedClaim.category?.name || '—'}</p>
            <p><strong>Status:</strong> <span className={statusClass(selectedClaim.status)}>{capitalise(selectedClaim.status)}</span></p>
            <p><strong>Submitted:</strong> {formatDate(selectedClaim.createdAt)}</p>
            {selectedClaim.description && <p><strong>Description:</strong> {selectedClaim.description}</p>}
            {selectedClaim.reviewNote && <p><strong>Review note:</strong> {selectedClaim.reviewNote}</p>}

            {selectedClaim.status === 'pending' && (
              <div className="claim-modal-upload">
                <h3>Upload Receipt</h3>
                <ReceiptUpload
                  claimId={selectedClaim._id}
                  onSuccess={() => {
                    setIsModalOpen(false);
                    fetchClaims();
                  }}
                />
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MyClaimsPage;
