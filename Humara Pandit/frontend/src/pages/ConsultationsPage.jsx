// src/pages/ConsultationsPage.jsx
// Full consultations list with search, filter, and delete — white & brown theme

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, Filter } from 'lucide-react';
import { useConsultations } from '../hooks/useConsultations';
import { useAuth } from '../context/AuthContext';
import ConsultationTable from '../components/ConsultationTable';
import Modal from '../components/Modal';

const ConsultationsPage = () => {
  const { isManager } = useAuth();
  const {
    consultations,
    loading,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    deleteConsultation,
  } = useConsultations();

  const [deleteModal, setDeleteModal] = useState({ open: false, id: null, name: '' });
  const [deleting, setDeleting] = useState(false);

  const openDeleteModal = (id, name) => setDeleteModal({ open: true, id, name });

  const confirmDelete = async () => {
    setDeleting(true);
    await deleteConsultation(deleteModal.id);
    setDeleting(false);
    setDeleteModal({ open: false, id: null, name: '' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brown-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            Consultations
          </h1>
          <p className="text-sm text-brown-500 mt-1">{consultations.length} records found</p>
        </div>
        {/* Add button hidden for manager */}
        {!isManager && (
          <Link to="/consultations/new" id="add-consultation-link" className="btn-primary">
            <PlusCircle size={16} />
            <span className="hidden sm:inline">Add New</span>
          </Link>
        )}
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brown-400" />
          <input
            id="search-input"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by client or astrologer name..."
            className="input-field pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={16} className="text-brown-400 flex-shrink-0" />
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input-field w-auto min-w-[140px]"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <ConsultationTable
          consultations={consultations}
          loading={loading}
          onDelete={openDeleteModal}
        />
      </div>

      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: null, name: '' })}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete Consultation"
        message={`Are you sure you want to delete the consultation for "${deleteModal.name}"? This action cannot be undone.`}
      />
    </div>
  );
};

export default ConsultationsPage;
