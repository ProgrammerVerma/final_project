import ExpenseForm from '../components/expenses/ExpenseForm';
import { useNavigate } from 'react-router-dom';

/**
 * Layer: React Client — Pages (Build Step 7)
 */

const SubmitExpensePage = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Submit Expense Claim</h2>
      </div>
      <div className="page-content page-content--narrow">
        <ExpenseForm onSuccess={() => navigate('/claims')} />
      </div>
    </div>
  );
};

export default SubmitExpensePage;
