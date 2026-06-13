// src/hooks/useConsultations.js
// Custom hook for consultation list with search + loading state

import { useState, useEffect, useCallback } from 'react';
import { consultationService } from '../services/consultationService';
import toast from 'react-hot-toast';

export const useConsultations = () => {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchConsultations = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const data = await consultationService.getAll(params);
      setConsultations(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to fetch consultations');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    // Debounce search by 400ms
    const timer = setTimeout(fetchConsultations, 400);
    return () => clearTimeout(timer);
  }, [fetchConsultations]);

  const deleteConsultation = async (id) => {
    try {
      await consultationService.delete(id);
      toast.success('Consultation deleted');
      setConsultations((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed');
    }
  };

  return {
    consultations,
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    fetchConsultations,
    deleteConsultation,
  };
};
