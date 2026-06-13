// src/pages/ConsultationDetailPage.jsx
// View consultation details — role-aware upload and edit buttons — white & brown theme

import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { consultationService } from '../services/consultationService';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';
import {
  ArrowLeft, Pencil, User, Phone, Star,
  Calendar, FileText, Upload, Mic, CheckCircle2, Clock,
} from 'lucide-react';

const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 py-3 border-b border-brown-50 last:border-0">
    <div className="flex-shrink-0 w-8 h-8 bg-brown-50 rounded-lg flex items-center justify-center mt-0.5">
      <Icon size={15} className="text-brown-500" />
    </div>
    <div>
      <p className="text-xs text-brown-400 font-semibold uppercase tracking-wide">{label}</p>
      <p className="text-sm text-brown-900 font-medium mt-0.5">{value || '—'}</p>
    </div>
  </div>
);

const ConsultationDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin, isAstrologer, isManager } = useAuth();

  const [consultation, setConsultation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const canEdit = isAdmin || isAstrologer;
  const canUpload = isAdmin || isAstrologer;

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await consultationService.getById(id);
        setConsultation(data);
      } catch {
        toast.error('Consultation not found');
        navigate('/consultations');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!['.mp3', '.wav', '.m4a'].includes(ext)) {
      toast.error('Only MP3, WAV, or M4A files are allowed');
      return;
    }
    setUploading(true);
    try {
      const result = await consultationService.uploadRecording(id, file);
      setConsultation((prev) => ({ ...prev, recordingUrl: result.recordingUrl }));
      toast.success('Recording uploaded successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <div className="py-20"><Spinner size="lg" /></div>;
  if (!consultation) return null;

  const recordingFullUrl = consultation.recordingUrl
    ? `${BACKEND_URL}${consultation.recordingUrl}`
    : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Top actions */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-brown-500 hover:text-brown-800 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>
        {/* Edit only for admin/astrologer */}
        {canEdit && (
          <Link to={`/consultations/${id}/edit`} id="edit-consultation-btn" className="btn-secondary">
            <Pencil size={15} /> Edit
          </Link>
        )}
      </div>

      {/* Status banner */}
      <div className="card p-5 flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-bold text-brown-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {consultation.clientName}
          </h1>
          <p className="text-sm text-brown-500 mt-0.5">Consultation with {consultation.astrologerName}</p>
        </div>
        {consultation.status === 'Completed' ? (
          <span className="status-completed text-sm px-3 py-1">
            <CheckCircle2 size={14} className="inline mr-1" /> Completed
          </span>
        ) : (
          <span className="status-pending text-sm px-3 py-1">
            <Clock size={14} className="inline mr-1" /> Pending
          </span>
        )}
      </div>

      {/* Info grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3
            className="text-sm font-bold text-brown-700 mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Client Information
          </h3>
          <InfoRow icon={User}  label="Name"  value={consultation.clientName} />
          <InfoRow icon={Phone} label="Phone" value={consultation.phoneNumber} />
        </div>
        <div className="card p-5">
          <h3
            className="text-sm font-bold text-brown-700 mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Consultation Information
          </h3>
          <InfoRow icon={Star}     label="Astrologer" value={consultation.astrologerName} />
          <InfoRow
            icon={Calendar}
            label="Date"
            value={new Date(consultation.consultationDate).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'long', year: 'numeric',
            })}
          />
        </div>
      </div>

      {/* Notes */}
      {consultation.notes && (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <FileText size={16} className="text-brown-500" />
            <h3
              className="text-sm font-bold text-brown-700"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Notes
            </h3>
          </div>
          <p className="text-sm text-brown-600 leading-relaxed whitespace-pre-wrap">{consultation.notes}</p>
        </div>
      )}

      {/* Recording section */}
      <div className="card p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Mic size={16} className="text-brown-500" />
          <h3
            className="text-sm font-bold text-brown-700"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Consultation Recording
          </h3>
          {isManager && (
            <span className="ml-auto text-xs text-brown-400 bg-brown-50 border border-brown-200 px-2 py-0.5 rounded-full">
              View only
            </span>
          )}
        </div>

        {recordingFullUrl ? (
          <div className="space-y-3">
            <audio controls className="w-full rounded-lg" style={{ accentColor: '#7d4a22' }}>
              <source src={recordingFullUrl} />
              Your browser does not support the audio element.
            </audio>
            <p className="text-xs text-brown-400">File: {consultation.recordingUrl.split('/').pop()}</p>
            {/* Replace only for admin/astrologer */}
            {canUpload && (
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="btn-secondary text-xs"
              >
                <Upload size={14} />
                {uploading ? 'Uploading...' : 'Replace Recording'}
              </button>
            )}
          </div>
        ) : canUpload ? (
          <div className="border-2 border-dashed border-brown-200 rounded-xl p-8 text-center hover:border-brown-400 transition-colors bg-cream-50">
            <div className="w-12 h-12 bg-brown-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Upload className="h-6 w-6 text-brown-400" />
            </div>
            <p className="text-sm font-semibold text-brown-700">Upload Recording</p>
            <p className="text-xs text-brown-400 mt-1">MP3, WAV, or M4A — max 50MB</p>
            <button
              id="upload-recording-btn"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="btn-primary mt-4"
            >
              {uploading ? 'Uploading...' : 'Choose File'}
            </button>
          </div>
        ) : (
          <div className="py-8 text-center text-brown-400 text-sm">
            <Mic className="h-8 w-8 mx-auto mb-2 text-brown-200" />
            No recording uploaded yet.
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,.wav,.m4a,audio/mpeg,audio/wav,audio/x-wav,audio/mp4"
          onChange={handleFileUpload}
          className="hidden"
          id="recording-file-input"
        />
      </div>

      {/* Timestamps */}
      <div className="card p-4 flex flex-col sm:flex-row gap-4 text-xs text-brown-400 bg-cream-50">
        <span>Created: {new Date(consultation.createdAt).toLocaleString('en-IN')}</span>
        <span>Updated: {new Date(consultation.updatedAt).toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
};

export default ConsultationDetailPage;
