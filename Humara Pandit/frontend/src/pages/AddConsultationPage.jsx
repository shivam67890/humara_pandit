// src/pages/AddConsultationPage.jsx
// Create a new consultation record — white & brown theme

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { consultationService } from '../services/consultationService';
import { useAuth } from '../context/AuthContext';
import ConsultationForm from '../components/ConsultationForm';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

const AddConsultationPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAstrologer, user } = useAuth();

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const created = await consultationService.create(formData);
      toast.success('Consultation created successfully!');
      navigate(`/consultations/${created._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create consultation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back link */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-brown-500 hover:text-brown-800 transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="card p-6 sm:p-8">
        <div className="mb-6">
          <h1
            className="text-xl font-bold text-brown-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            New Consultation
          </h1>
          <p className="text-sm text-brown-500 mt-1">Fill in the details to create a new consultation record.</p>
        </div>
        <ConsultationForm
          onSubmit={handleSubmit}
          loading={loading}
          submitLabel="Create Consultation"
          lockAstrologer={isAstrologer}
          defaultValues={isAstrologer ? { astrologerName: user?.name || '' } : {}}
        />
      </div>
    </div>
  );
};

export default AddConsultationPage;
