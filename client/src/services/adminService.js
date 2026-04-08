import api from './api';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/adminService.js)
 */

const getUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

const updateRole = async (userId, role) => {
  const response = await api.patch(`/admin/users/${userId}/role`, { role });
  return response.data;
};

const getCategories = async () => {
  const response = await api.get('/admin/categories');
  return response.data;
};

const createCategory = async (data) => {
  const response = await api.post('/admin/categories', data);
  return response.data;
};

const getAuditLogs = async () => {
  const response = await api.get('/admin/logs');
  return response.data;
};

export default { getUsers, updateRole, getCategories, createCategory, getAuditLogs };
