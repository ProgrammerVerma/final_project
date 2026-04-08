import { useState } from 'react';
import UserManagement from '../components/admin/UserManagement';
import CategoryManagement from '../components/admin/CategoryManagement';
import AuditLogs from '../components/admin/AuditLogs';

/**
 * Layer: React Client — Pages (Build Step 7)
 * Satisfies: Section 4 (admin/manager panel threat surface)
 */

const TABS = [
  { id: 'users', label: '👥 Users' },
  { id: 'categories', label: '🏷 Categories' },
  { id: 'logs', label: '📋 Audit Logs' },
];

const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Admin Panel</h2>
      </div>

      <nav className="tab-nav" role="tablist" aria-label="Admin sections">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            id={`admin-tab-${id}`}
            role="tab"
            aria-selected={activeTab === id}
            className={`tab-btn${activeTab === id ? ' tab-btn--active' : ''}`}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div className="page-content" role="tabpanel">
        {activeTab === 'users' && <UserManagement />}
        {activeTab === 'categories' && <CategoryManagement />}
        {activeTab === 'logs' && <AuditLogs />}
      </div>
    </div>
  );
};

export default AdminPage;
