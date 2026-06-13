// src/services/userService.js
// User management API calls (admin only)

import api from './api';

export const userService = {
  /**
   * Get all users
   */
  getAll: async () => {
    const res = await api.get('/users');
    return res.data.data;
  },

  /**
   * Create a new user (astrologer or manager)
   */
  create: async (data) => {
    const res = await api.post('/users', data);
    return res.data.data;
  },

  /**
   * Delete a user by ID
   */
  delete: async (id) => {
    const res = await api.delete(`/users/${id}`);
    return res.data;
  },
};
