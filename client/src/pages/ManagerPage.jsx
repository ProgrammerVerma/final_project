import ClaimReview from '../components/manager/ClaimReview';

/**
 * Layer: React Client — Pages (Build Step 7)
 */

const ManagerPage = () => (
  <div className="page">
    <div className="page-header">
      <h2 className="page-title">Review Claims</h2>
    </div>
    <div className="page-content">
      <ClaimReview />
    </div>
  </div>
);

export default ManagerPage;
