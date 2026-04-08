import { useState, useCallback } from 'react';
import expenseService from '../services/expenseService';

/**
 * Layer: React Client — Hooks (Build Step 7)
 * Satisfies: Section 10 (hooks/useExpenses.js)
 * Encapsulates loading/error state for expense data fetching.
 */

const useExpenses = () => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchClaims = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await expenseService.getClaims();
      setClaims(data.claims);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load claims.');
    } finally {
      setLoading(false);
    }
  }, []);

  const searchClaims = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await expenseService.searchClaims(params);
      setClaims(data.claims);
    } catch (err) {
      setError(err.response?.data?.message || 'Search failed.');
    } finally {
      setLoading(false);
    }
  }, []);

  return { claims, loading, error, fetchClaims, searchClaims };
};

export default useExpenses;
