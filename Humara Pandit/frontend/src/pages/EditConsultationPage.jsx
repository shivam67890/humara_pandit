// src/pages/EditConsultationPage.jsx
// Edit an existing consultation record — white & brown theme

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { consultationService } from '../services/consultationService';
import ConsultationForm from '../components/ConsultationForm';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

const EditConsultationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [consultation, setConsultation] = useState(null);
  const [loadingData, setLoadingData] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await consultationService.getById(id);
        // Format date to YYYY-MM-DD for the date input
        data.consultationDate = data.consultationDate
          ? new Date(data.consultationDate).toISOString().split('T')[0]
          : '';
        setConsultation(data);
      } catch (err) {
        toast.error('Consultation not found');
        navigate('/consultations');
      } finally {
        setLoadingData(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setSaving(true);
    try {
      await consultationService.update(id, formData);
      toast.success('Consultation updated!');
      navigate(`/consultations/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loadingData) {
    return (
      <div className="py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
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
            Edit Consultation
          </h1>
          <p className="text-sm text-brown-500 mt-1">Update the details for {consultation?.clientName}.</p>
        </div>
        {consultation && (
          <ConsultationForm
            defaultValues={consultation}
            onSubmit={handleSubmit}
            loading={saving}
            submitLabel="Save Changes"
          />
        )}
      </div>
    </div>
  );
};

export default EditConsultationPage;
