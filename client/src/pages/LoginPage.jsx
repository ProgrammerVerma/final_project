import LoginForm from '../components/auth/LoginForm';

/**
 * Layer: React Client — Pages (Build Step 7)
 */

const LoginPage = () => (
  <div className="login-page" aria-label="Login page">
    <div className="login-card">
      <div className="login-card-header">
        <span className="login-logo">💼</span>
        <h1 className="login-title">ExpenseSecure</h1>
        <p className="login-subtitle">Secure Expense Reimbursement System</p>
      </div>
      <LoginForm />
    </div>
  </div>
);

export default LoginPage;
