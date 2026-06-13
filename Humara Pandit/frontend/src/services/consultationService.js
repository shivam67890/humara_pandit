// src/services/consultationService.js
// All consultation-related API calls

import api from './api';

export const consultationService = {
  /**
   * Fetch all consultations (optional search + status filter)
   */
  getAll: async (params = {}) => {
    const res = await api.get('/consultations', { params });
    return res.data.data;
  },

  /**
   * Fetch single consultation by ID
   */
  getById: async (id) => {
    const res = await api.get(`/consultations/${id}`);
    return res.data.data;
  },

  /**
   * Get dashboard statistics
   */
  getStats: async () => {
    const res = await api.get('/consultations/stats');
    return res.data.data;
  },

  /**
   * Create a new consultation
   */
  create: async (data) => {
    const res = await api.post('/consultations', data);
    return res.data.data;
  },

  /**
   * Update an existing consultation
   */
  update: async (id, data) => {
    const res = await api.put(`/consultations/${id}`, data);
    return res.data.data;
  },

  /**
   * Delete a consultation
   */
  delete: async (id) => {
    const res = await api.delete(`/consultations/${id}`);
    return res.data;
  },

  /**
   * Upload audio recording for a consultation
   * @param {string} consultationId
   * @param {File} file - MP3, WAV, or M4A file
   */
  uploadRecording: async (consultationId, file) => {
    const formData = new FormData();
    formData.append('recording', file);
    const res = await api.post(`/consultations/upload/${consultationId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data;
  },
};
