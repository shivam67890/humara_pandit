// src/components/ConsultationTable.jsx
// Responsive consultations data table — role-aware action buttons, white & brown theme

import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, Mic, MicOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Spinner from './Spinner';

const StatusBadge = ({ status }) =>
  status === 'Completed' ? (
    <span className="status-completed">Completed</span>
  ) : (
    <span className="status-pending">Pending</span>
  );

const ConsultationTable = ({ consultations, loading, onDelete }) => {
  const { isAdmin, isAstrologer } = useAuth();
  const canEdit = isAdmin || isAstrologer;
  const canDelete = isAdmin;

  if (loading) {
    return (
      <div className="py-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!consultations.length) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 bg-brown-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <MicOff className="h-8 w-8 text-brown-300" />
        </div>
        <p className="text-brown-600 font-medium">No consultations found</p>
        <p className="text-brown-400 text-sm mt-1">Try adjusting your search or add a new consultation.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-brown-100 bg-cream-50">
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider">Client</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider hidden sm:table-cell">Phone</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider hidden md:table-cell">Astrologer</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider hidden lg:table-cell">Date</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider">Status</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-brown-500 uppercase tracking-wider hidden sm:table-cell">Recording</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-brown-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-brown-50">
          {consultations.map((c) => (
            <tr key={c._id} className="hover:bg-cream-50 transition-colors">
              <td className="px-4 py-3.5">
                <div>
                  <p className="font-semibold text-brown-900">{c.clientName}</p>
                  <p className="text-brown-400 text-xs sm:hidden">{c.phoneNumber}</p>
                </div>
              </td>
              <td className="px-4 py-3.5 text-brown-600 hidden sm:table-cell">{c.phoneNumber}</td>
              <td className="px-4 py-3.5 text-brown-600 hidden md:table-cell">{c.astrologerName}</td>
              <td className="px-4 py-3.5 text-brown-600 hidden lg:table-cell">
                {new Date(c.consultationDate).toLocaleDateString('en-IN')}
              </td>
              <td className="px-4 py-3.5">
                <StatusBadge status={c.status} />
              </td>
              <td className="px-4 py-3.5 hidden sm:table-cell">
                {c.recordingUrl ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-full">
                    <Mic size={12} /> Uploaded
                  </span>
                ) : (
                  <span className="text-xs text-brown-400">No recording</span>
                )}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center justify-end gap-1">
                  {/* View — all roles */}
                  <Link
                    to={`/consultations/${c._id}`}
                    id={`view-btn-${c._id}`}
                    className="p-1.5 rounded-lg text-brown-400 hover:text-brown-700 hover:bg-brown-50 transition-colors"
                    title="View"
                  >
                    <Eye size={16} />
                  </Link>

                  {/* Edit — admin + astrologer only */}
                  {canEdit && (
                    <Link
                      to={`/consultations/${c._id}/edit`}
                      id={`edit-btn-${c._id}`}
                      className="p-1.5 rounded-lg text-brown-400 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={16} />
                    </Link>
                  )}

                  {/* Delete — admin only */}
                  {canDelete && (
                    <button
                      id={`delete-btn-${c._id}`}
                      onClick={() => onDelete(c._id, c.clientName)}
                      className="p-1.5 rounded-lg text-brown-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConsultationTable;
