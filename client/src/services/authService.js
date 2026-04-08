import api from './api';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/authService.js)
 */

const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

const logout = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export default { login, logout, getMe };
