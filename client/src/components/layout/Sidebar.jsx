import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

/**
 * Layer: React Client — Layout (Build Step 7)
 * Role-aware sidebar navigation.
 * Employees: Dashboard, Submit Expense, My Claims
 * Managers: above + Review Claims
 * Admins: all + Users, Categories, Audit Logs
 */

const NAV_ITEMS = {
  employee: [
    { to: '/dashboard', label: '🏠 Dashboard' },
    { to: '/submit', label: '➕ Submit Expense' },
    { to: '/claims', label: '📋 My Claims' },
  ],
  manager: [
    { to: '/dashboard', label: '🏠 Dashboard' },
    { to: '/submit', label: '➕ Submit Expense' },
    { to: '/claims', label: '📋 My Claims' },
    { to: '/manager', label: '✅ Review Claims' },
  ],
  admin: [
    { to: '/dashboard', label: '🏠 Dashboard' },
    { to: '/submit', label: '➕ Submit Expense' },
    { to: '/claims', label: '📋 My Claims' },
    { to: '/manager', label: '✅ Review Claims' },
    { to: '/admin', label: '⚙️ Admin Panel' },
  ],
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const items = NAV_ITEMS[user?.role] || NAV_ITEMS.employee;

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out successfully.');
    navigate('/login');
  };

  return (
    <aside className="sidebar" aria-label="Main navigation">
      <div className="sidebar-brand">
        <span className="sidebar-logo">💼</span>
        <span className="sidebar-title">ExpenseSecure</span>
      </div>

      <nav className="sidebar-nav">
        <ul className="sidebar-nav-list">
          {items.map(({ to, label }) => (
            <li key={to} className="sidebar-nav-item">
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `sidebar-nav-link${isActive ? ' sidebar-nav-link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <span className="sidebar-user-email">{user?.email}</span>
          <span className="sidebar-user-role badge badge--role">{user?.role}</span>
        </div>
        <button
          id="logout-btn"
          className="btn btn--ghost btn--full"
          onClick={handleLogout}
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
