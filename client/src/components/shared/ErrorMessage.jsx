/**
 * Layer: React Client — Shared Components (Build Step 7)
 */

const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return (
    <div className="error-message" role="alert" aria-live="assertive">
      <span className="error-icon">⚠</span>
      <span>{message}</span>
    </div>
  );
};

export default ErrorMessage;
