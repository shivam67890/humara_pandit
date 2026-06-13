// src/components/ConsultationForm.jsx
// Reusable form for creating and editing consultations — white & brown theme
// NOTE: Field inputs are inlined (not extracted as inner components)
// to avoid React remount-on-rerender focus loss.

import { useState } from 'react';

const initialState = {
  clientName: '',
  phoneNumber: '',
  astrologerName: '',
  consultationDate: '',
  status: 'Pending',
  notes: '',
};

const REQUIRED = ['clientName', 'phoneNumber', 'astrologerName', 'consultationDate'];

const ConsultationForm = ({ defaultValues = {}, onSubmit, loading, submitLabel = 'Save', lockAstrologer = false }) => {
  const [form, setForm] = useState({ ...initialState, ...defaultValues });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.clientName.trim()) errs.clientName = 'Client name is required';
    if (!form.phoneNumber.trim()) errs.phoneNumber = 'Phone number is required';
    if (!form.astrologerName.trim()) errs.astrologerName = 'Astrologer name is required';
    if (!form.consultationDate) errs.consultationDate = 'Date is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  const inputClass = (name) =>
    `input-field${errors[name] ? ' border-red-400 focus:ring-red-400' : ''}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Client Name */}
        <div>
          <label htmlFor="clientName" className="input-label">
            Client Name <span className="text-red-500">*</span>
          </label>
          <input
            id="clientName"
            name="clientName"
            type="text"
            value={form.clientName}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className={inputClass('clientName')}
          />
          {errors.clientName && <p className="mt-1 text-xs text-red-500">{errors.clientName}</p>}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phoneNumber" className="input-label">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phoneNumber"
            name="phoneNumber"
            type="text"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="e.g. +91 9876543210"
            className={inputClass('phoneNumber')}
          />
          {errors.phoneNumber && <p className="mt-1 text-xs text-red-500">{errors.phoneNumber}</p>}
        </div>

        {/* Astrologer Name */}
        <div>
          <label htmlFor="astrologerName" className="input-label">
            Astrologer Name <span className="text-red-500">*</span>
          </label>
          <input
            id="astrologerName"
            name="astrologerName"
            type="text"
            value={form.astrologerName}
            onChange={handleChange}
            placeholder="e.g. Pandit Ramesh"
            disabled={lockAstrologer}
            className={`${inputClass('astrologerName')}${lockAstrologer ? ' bg-cream-100 text-brown-400 cursor-not-allowed' : ''}`}
          />
          {errors.astrologerName && <p className="mt-1 text-xs text-red-500">{errors.astrologerName}</p>}
          {lockAstrologer && <p className="mt-1 text-xs text-brown-400">Auto-assigned to your account.</p>}
        </div>

        {/* Consultation Date */}
        <div>
          <label htmlFor="consultationDate" className="input-label">
            Consultation Date <span className="text-red-500">*</span>
          </label>
          <input
            id="consultationDate"
            name="consultationDate"
            type="date"
            value={form.consultationDate}
            onChange={handleChange}
            className={inputClass('consultationDate')}
          />
          {errors.consultationDate && <p className="mt-1 text-xs text-red-500">{errors.consultationDate}</p>}
        </div>
      </div>

      {/* Status */}
      <div>
        <label htmlFor="status" className="input-label">Status</label>
        <select
          id="status"
          name="status"
          value={form.status}
          onChange={handleChange}
          className="input-field"
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="input-label">Notes</label>
        <textarea
          id="notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Additional notes about the consultation..."
          rows={4}
          className="input-field resize-none"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          id="submit-consultation-btn"
          disabled={loading}
          className="btn-primary w-full sm:w-auto"
        >
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ConsultationForm;
