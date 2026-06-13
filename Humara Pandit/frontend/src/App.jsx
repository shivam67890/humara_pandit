// src/App.jsx
// Root component: wraps app with AuthProvider and sets up all routes

import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';
import RoleRoute from './routes/RoleRoute';
import MainLayout from './layouts/MainLayout';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ConsultationsPage from './pages/ConsultationsPage';
import AddConsultationPage from './pages/AddConsultationPage';
import EditConsultationPage from './pages/EditConsultationPage';
import ConsultationDetailPage from './pages/ConsultationDetailPage';
import UserManagementPage from './pages/UserManagementPage';

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected — requires any authenticated user */}
        <Route element={<PrivateRoute />}>
          <Route element={<MainLayout />}>

            {/* All roles */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/consultations" element={<ConsultationsPage />} />
            <Route path="/consultations/:id" element={<ConsultationDetailPage />} />

            {/* Admin + Astrologer only */}
            <Route element={<RoleRoute allowedRoles={['admin', 'astrologer']} />}>
              <Route path="/consultations/new" element={<AddConsultationPage />} />
              <Route path="/consultations/:id/edit" element={<EditConsultationPage />} />
            </Route>

            {/* Admin only */}
            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route path="/users" element={<UserManagementPage />} />
            </Route>

          </Route>
        </Route>

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
