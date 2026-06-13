// src/components/Sidebar.jsx
// Left navigation sidebar — role-aware nav items, white & brown theme

import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  Star,
  LogOut,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout, isAdmin, isManager } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  // Role badge colors — warm tones
  const roleBadge = {
    admin:      'bg-brown-600/20 text-brown-800 border border-brown-300',
    astrologer: 'bg-amber-100 text-amber-800 border border-amber-300',
    manager:    'bg-emerald-100 text-emerald-800 border border-emerald-300',
  };

  // Nav items — conditionally shown based on role
  const navItems = [
    { to: '/dashboard',         label: 'Dashboard',      icon: LayoutDashboard, show: true },
    { to: '/consultations',     label: 'Consultations',  icon: ClipboardList,   show: true },
    { to: '/consultations/new', label: 'Add Consultation', icon: PlusCircle,    show: !isManager },
    { to: '/users',             label: 'User Management', icon: Users,          show: isAdmin },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 z-30 flex flex-col transition-transform duration-300 ease-in-out
          bg-gradient-to-b from-brown-800 via-brown-700 to-brown-800 mandala-bg
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto lg:h-auto lg:flex-shrink-0`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6 border-b border-brown-600/40">
          <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center ring-1 ring-white/20">
            <Star className="h-5 w-5 text-cream-300" fill="currentColor" />
          </div>
          <div>
            <h1 className="text-white font-bold text-base leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              Humara Pandit
            </h1>
            <p className="text-brown-200 text-xs mt-0.5 tracking-wide">Consultation CRM</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
          {navItems
            .filter((item) => item.show)
            .map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-white/20 text-white shadow-sm ring-1 ring-white/10'
                    : 'text-brown-100 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon size={18} className="flex-shrink-0" />
                {label}
              </NavLink>
            ))}
        </nav>

        {/* Decorative divider */}
        <div className="mx-4 border-t border-brown-600/40" />

        {/* User info + role badge + logout */}
        <div className="px-3 py-4">
          <div className="flex items-center gap-3 px-4 py-3 mb-2 rounded-xl bg-white/10 ring-1 ring-white/10">
            <div className="w-9 h-9 rounded-full bg-brown-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ring-2 ring-white/30">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user?.name || 'User'}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${roleBadge[user?.role] || roleBadge.astrologer}`}>
                {user?.role}
              </span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            id="logout-btn"
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-brown-200 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
