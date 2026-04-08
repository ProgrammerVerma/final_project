import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../shared/LoadingSpinner';

/**
 * Layer: React Client — Auth Components (Build Step 7)
 * Satisfies: Section 10 (ProtectedRoute.jsx), A01 Broken Access Control (client-side guard)
 *
 * NOTE: This is a UX convenience — the server enforces all access control authoritatively.
 */

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <LoadingSpinner message="Verifying session..." />;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
