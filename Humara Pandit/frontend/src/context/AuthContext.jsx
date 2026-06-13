// src/context/AuthContext.jsx
// Global authentication state — exposes role and name for RBAC

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('hp_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const data = await authService.getMe(token);
        setUser(data);
      } catch {
        localStorage.removeItem('hp_token');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, [token]);

  const login = useCallback(async (username, password) => {
    const { token: newToken, user: userData } = await authService.login(username, password);
    localStorage.setItem('hp_token', newToken);
    setToken(newToken);
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('hp_token');
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = !!token && !!user;

  // Convenience role helpers
  const isAdmin = user?.role === 'admin';
  const isAstrologer = user?.role === 'astrologer';
  const isManager = user?.role === 'manager';

  return (
    <AuthContext.Provider value={{
      user,
      token,
      loading,
      isAuthenticated,
      isAdmin,
      isAstrologer,
      isManager,
      login,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
