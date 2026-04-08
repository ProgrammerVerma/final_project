import axios from 'axios';

/**
 * Layer: Client Services (Build Step 7)
 * Satisfies: Section 10 (services/api.js), A07 Authentication
 *
 * Single shared axios instance. All other service files import this — they
 * never create their own axios instances.
 *
 * Request interceptor: attaches JWT from localStorage on every request.
 * Response interceptor: catches 401s, clears stale token, redirects to /login.
 */

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Authorization header before every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 responses globally — token expired or invalid
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // Redirect to login — avoid react-router dependency here to keep this generic
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
