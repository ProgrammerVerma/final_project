/**
 * Layer: React Client — Shared Components (Build Step 7)
 */

const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="spinner-container" role="status" aria-label={message}>
    <div className="spinner" />
    <p className="spinner-text">{message}</p>
  </div>
);

export default LoadingSpinner;
