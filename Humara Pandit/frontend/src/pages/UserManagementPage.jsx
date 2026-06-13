// src/pages/UserManagementPage.jsx
// Admin-only: create and manage CRM users (astrologers, managers) — white & brown theme

import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';
import { UserPlus, Trash2, Shield, Star, Eye, Users } from 'lucide-react';

const roleBadge = {
  admin:      { label: 'Admin',      cls: 'bg-brown-100 text-brown-700 border border-brown-200',    icon: Shield },
  astrologer: { label: 'Astrologer', cls: 'bg-amber-100 text-amber-700 border border-amber-200',    icon: Star   },
  manager:    { label: 'Manager',    cls: 'bg-emerald-100 text-emerald-700 border border-emerald-200', icon: Eye  },
};

const initialForm = { name: '', username: '', password: '', role: 'astrologer' };

const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, name: '' });
  const [deleting, setDeleting] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const data = await userService.getAll();
      setUsers(data);
    } catch (err) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.username.trim()) errs.username = 'Username is required';
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (!form.role) errs.role = 'Role is required';
    return errs;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setFormErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    setSaving(true);
    try {
      await userService.create(form);
      toast.success(`${form.role.charAt(0).toUpperCase() + form.role.slice(1)} "${form.name}" created!`);
      setForm(initialForm);
      setShowForm(false);
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create user');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await userService.delete(deleteModal.id);
      toast.success('User deleted');
      setUsers((prev) => prev.filter((u) => u._id !== deleteModal.id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    } finally {
      setDeleting(false);
      setDeleteModal({ open: false, id: null, name: '' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-brown-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            User Management
          </h1>
          <p className="text-sm text-brown-500 mt-1">Manage astrologer and manager accounts</p>
        </div>
        <button
          id="add-user-btn"
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          <UserPlus size={16} />
          Add User
        </button>
      </div>

      {/* Create user form */}
      {showForm && (
        <div className="card p-6 animate-slide-in border-l-4 border-brown-500">
          <h3
            className="text-base font-bold text-brown-900 mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Create New User
          </h3>
          <form onSubmit={handleCreate} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* Full Name */}
              <div>
                <label htmlFor="name" className="input-label">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="name" name="name" type="text"
                  value={form.name} onChange={handleChange}
                  placeholder="e.g. Pandit Ramesh"
                  className={`input-field ${formErrors.name ? 'border-red-400' : ''}`}
                />
                {formErrors.name && <p className="mt-1 text-xs text-red-500">{formErrors.name}</p>}
                <p className="mt-1 text-xs text-brown-400">
                  For astrologers: must match the "Astrologer Name" in consultations exactly.
                </p>
              </div>

              {/* Username */}
              <div>
                <label htmlFor="username" className="input-label">
                  Username <span className="text-red-500">*</span>
                </label>
                <input
                  id="username" name="username" type="text"
                  value={form.username} onChange={handleChange}
                  placeholder="e.g. pandit_ramesh"
                  className={`input-field ${formErrors.username ? 'border-red-400' : ''}`}
                />
                {formErrors.username && <p className="mt-1 text-xs text-red-500">{formErrors.username}</p>}
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="input-label">
                  Password <span className="text-red-500">*</span>
                </label>
                <input
                  id="password" name="password" type="password"
                  value={form.password} onChange={handleChange}
                  placeholder="Min. 6 characters"
                  className={`input-field ${formErrors.password ? 'border-red-400' : ''}`}
                />
                {formErrors.password && <p className="mt-1 text-xs text-red-500">{formErrors.password}</p>}
              </div>

              {/* Role */}
              <div>
                <label htmlFor="role" className="input-label">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  id="role" name="role"
                  value={form.role} onChange={handleChange}
                  className="input-field"
                >
                  <option value="astrologer">Astrologer</option>
                  <option value="manager">Manager</option>
                </select>
                <p className="mt-1 text-xs text-brown-400">
                  Astrologer: own consultations. Manager: read-only all.
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary">
                {saving ? 'Creating...' : 'Create User'}
              </button>
              <button
                type="button"
                onClick={() => { setShowForm(false); setForm(initialForm); setFormErrors({}); }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Users table */}
      <div className="card">
        {/* Role legend */}
        <div className="px-6 py-4 border-b border-brown-100 flex flex-wrap gap-3 bg-cream-50 rounded-t-xl">
          {Object.entries(roleBadge).map(([role, { label, cls, icon: Icon }]) => (
            <span key={role} className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${cls}`}>
              <Icon size={12} /> {label}
            </span>
          ))}
        </div>

        {loading ? (
          <div className="py-20"><Spinner size="lg" /></div>
        ) : users.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-16 h-16 bg-brown-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="h-8 w-8 text-brown-300" />
            </div>
            <p className="text-brown-500 font-medium">No users yet</p>
            <p className="text-brown-400 text-sm mt-1">Click "Add User" to create your first user.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brown-100 bg-cream-50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider">Username</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider hidden sm:table-cell">Created</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-brown-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brown-50">
                {users.map((u) => {
                  const badge = roleBadge[u.role] || roleBadge.astrologer;
                  const BadgeIcon = badge.icon;
                  return (
                    <tr key={u._id} className="hover:bg-cream-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-brown-100 flex items-center justify-center text-brown-700 font-bold text-sm flex-shrink-0 ring-2 ring-brown-200">
                            {(u.name || u.username || '?').charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-brown-900">{u.name || u.username}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-brown-500">@{u.username}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}>
                          <BadgeIcon size={12} /> {badge.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-brown-400 text-xs hidden sm:table-cell">
                        {new Date(u.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end">
                          {u.role !== 'admin' ? (
                            <button
                              id={`delete-user-${u._id}`}
                              onClick={() => setDeleteModal({ open: true, id: u._id, name: u.name })}
                              className="p-1.5 rounded-lg text-brown-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete user"
                            >
                              <Trash2 size={16} />
                            </button>
                          ) : (
                            <span className="text-xs text-brown-200 pr-2 italic">Protected</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: null, name: '' })}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete User"
        message={`Are you sure you want to delete "${deleteModal.name}"? They will no longer be able to log in.`}
      />
    </div>
  );
};

export default UserManagementPage;
