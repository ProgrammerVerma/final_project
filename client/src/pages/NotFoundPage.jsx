import { Link } from 'react-router-dom';

/**
 * Layer: React Client — Pages (Build Step 7)
 */

const NotFoundPage = () => (
  <div className="not-found-page" aria-label="Page not found">
    <div className="not-found-content">
      <h1 className="not-found-code">404</h1>
      <h2 className="not-found-title">Page Not Found</h2>
      <p className="not-found-message">
        The page you are looking for does not exist or you do not have access to it.
      </p>
      <Link to="/dashboard" className="btn btn--primary">
        Back to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
