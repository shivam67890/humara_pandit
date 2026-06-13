// src/routes/RoleRoute.jsx
// Route guard that restricts access to specific roles

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';

/**
 * Renders children only if the user has one of the allowedRoles.
 * Otherwise redirects to /dashboard.
 */
const RoleRoute = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return allowedRoles.includes(user?.role)
    ? <Outlet />
    : <Navigate to="/dashboard" replace />;
};

export default RoleRoute;
