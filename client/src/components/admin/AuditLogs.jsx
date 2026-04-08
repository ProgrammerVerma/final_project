import { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import { formatDateTime } from '../../utils/formatters';

/**
 * Layer: React Client — Admin Components (Build Step 7)
 * Satisfies: A09 Security Logging — surfaces audit logs to admins
 */

const ACTION_COLOURS = {
  LOGIN_SUCCESS: '#22c55e',
  LOGIN_FAILED: '#ef4444',
  LOGOUT: '#94a3b8',
  CLAIM_CREATED: '#3b82f6',
  CLAIM_APPROVED: '#22c55e',
  CLAIM_REJECTED: '#ef4444',
  RECEIPT_UPLOADED: '#a855f7',
  ROLE_CHANGED: '#f59e0b',
  CATEGORY_CREATED: '#06b6d4',
};

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    adminService.getAuditLogs()
      .then(({ data }) => setLogs(data.logs))
      .catch(() => setError('Failed to load audit logs.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner message="Loading audit logs…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="audit-logs">
      <h2 className="section-title">Audit Logs ({logs.length})</h2>
      <div className="table-wrapper audit-table-wrapper">
        <table className="data-table" aria-label="Audit logs">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Action</th>
              <th>User</th>
              <th>Target</th>
              <th>IP Address</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id}>
                <td className="audit-timestamp">{formatDateTime(log.timestamp)}</td>
                <td>
                  <span
                    className="audit-action-badge"
                    style={{ backgroundColor: ACTION_COLOURS[log.action] || '#64748b' }}
                  >
                    {log.action}
                  </span>
                </td>
                <td>{log.userId?.email || <em>anonymous</em>}</td>
                <td>
                  {log.targetModel
                    ? `${log.targetModel}: ${String(log.targetId || '').slice(-6)}`
                    : '—'}
                </td>
                <td>{log.ipAddress || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditLogs;
