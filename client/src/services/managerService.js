import api from './api';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/managerService.js)
 */

const getPendingClaims = async () => {
  const response = await api.get('/manager/claims');
  return response.data;
};

const reviewClaim = async (claimId, action, reviewNote = '') => {
  const response = await api.patch(`/manager/claims/${claimId}`, { action, reviewNote });
  return response.data;
};

export default { getPendingClaims, reviewClaim };
