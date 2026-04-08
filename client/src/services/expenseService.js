import api from './api';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/expenseService.js)
 */

const createClaim = async (data) => {
  const response = await api.post('/expenses', data);
  return response.data;
};

const getClaims = async () => {
  const response = await api.get('/expenses');
  return response.data;
};

const searchClaims = async (params) => {
  const response = await api.get('/expenses/search', { params });
  return response.data;
};

const getClaimById = async (id) => {
  const response = await api.get(`/expenses/${id}`);
  return response.data;
};

const getCategories = async () => {
  const response = await api.get('/expenses/categories');
  return response.data;
};

export default { createClaim, getClaims, searchClaims, getClaimById, getCategories };
