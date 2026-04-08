import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDate, capitalise } from '../utils/formatters';

/**
 * Layer: React Client — Pages (Build Step 7)
 */

const DashboardPage = () => {
  const { user } = useAuth();

  const roleDescriptions = {
    employee: 'Submit expense claims, upload receipts, and track your reimbursements.',
    manager: 'Review and approve pending expense claims from employees.',
    admin: 'Manage users, categories, and view the full security audit log.',
  };

  return (
    <div className="dashboard-page page">
      <div className="page-header">
        <h2 className="page-title">Welcome, {user?.email}</h2>
        <span className="badge badge--role">{capitalise(user?.role)}</span>
      </div>

      <div className="dashboard-description">
        <p>{roleDescriptions[user?.role] || ''}</p>
      </div>

      <div className="dashboard-cards">
        {user?.role === 'employee' && (
          <>
            <div className="info-card">
              <h3>Submit an Expense</h3>
              <p>Click <strong>Submit Expense</strong> in the sidebar to create a new claim.</p>
            </div>
            <div className="info-card">
              <h3>Track Claims</h3>
              <p>View all your submitted claims and their status via <strong>My Claims</strong>.</p>
            </div>
          </>
        )}
        {user?.role === 'manager' && (
          <div className="info-card">
            <h3>Review Claims</h3>
            <p>Use <strong>Review Claims</strong> to approve or reject pending submissions.</p>
          </div>
        )}
        {user?.role === 'admin' && (
          <div className="info-card">
            <h3>Admin Panel</h3>
            <p>Manage users, expense categories, and review the full security audit log.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
