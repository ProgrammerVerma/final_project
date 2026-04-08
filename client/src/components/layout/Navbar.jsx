import { useAuth } from '../../context/AuthContext';
import { capitalise } from '../../utils/formatters';

/**
 * Layer: React Client — Layout (Build Step 7)
 */

const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="navbar" role="banner">
      <div className="navbar-content">
        <h1 className="navbar-heading">Secure Expense Reimbursement</h1>
        {user && (
          <div className="navbar-user" aria-label="Current user info">
            <span className="navbar-role">{capitalise(user.role)}</span>
            <span className="navbar-email">{user.email}</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
