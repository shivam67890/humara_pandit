// src/services/authService.js
// Auth API calls

import api from './api';

export const authService = {
  /**
   * Login with username and password
   * Returns { token, user }
   */
  login: async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    return res.data.data;
  },

  /**
   * Fetch current logged-in user using stored token
   */
  getMe: async () => {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
};
