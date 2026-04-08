import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import adminService from '../../services/adminService';
import LoadingSpinner from '../shared/LoadingSpinner';
import ErrorMessage from '../shared/ErrorMessage';
import { formatDate, capitalise } from '../../utils/formatters';
import { roleRules } from '../../utils/validators';
import { useForm } from 'react-hook-form';

/**
 * Layer: React Client — Admin Components (Build Step 7)
 * Satisfies: Section 4 (admin/manager panel threat surface), A01 RBAC
 */

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  const fetchUsers = async () => {
    try {
      const { data } = await adminService.getUsers();
      setUsers(data.users);
    } catch {
      setError('Failed to load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const onRoleUpdate = async (userId, data) => {
    try {
      await adminService.updateRole(userId, data.role);
      toast.success('Role updated successfully.');
      setEditingId(null);
      reset();
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    }
  };

  if (loading) return <LoadingSpinner message="Loading users…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="user-management">
      <h2 className="section-title">User Management ({users.length})</h2>
      <div className="table-wrapper">
        <table className="data-table" aria-label="User list">
          <thead>
            <tr>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.email}</td>
                <td><span className="badge badge--role">{capitalise(user.role)}</span></td>
                <td>{formatDate(user.createdAt)}</td>
                <td>
                  {editingId === user._id ? (
                    <form
                      onSubmit={handleSubmit((d) => onRoleUpdate(user._id, d))}
                      className="inline-form"
                    >
                      <select
                        id={`role-select-${user._id}`}
                        className="form-select form-select--sm"
                        defaultValue={user.role}
                        {...register('role', roleRules)}
                      >
                        <option value="employee">Employee</option>
                        <option value="manager">Manager</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button type="submit" className="btn btn--primary btn--sm">Save</button>
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => setEditingId(null)}>Cancel</button>
                    </form>
                  ) : (
                    <button
                      id={`edit-role-${user._id}`}
                      className="btn btn--ghost btn--sm"
                      onClick={() => setEditingId(user._id)}
                    >
                      Change Role
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;
