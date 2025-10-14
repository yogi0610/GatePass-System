import React, { useState } from 'react';
import api from '../utils/api';
import './LeaveForm.css';

const LeaveForm = ({ type, student, onBack }) => {
  const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format

  const [formData, setFormData] = useState({
    fromDate: '',
    toDate: '',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fromDate, toDate, reason } = formData;

    // Basic validation
    if (!fromDate || !toDate || !reason || reason.length < 10) {
      alert('Please fill all fields. Reason must be at least 10 characters.');
      return;
    }
    if (toDate < fromDate) {
      alert('To date must be on or after from date.');
      return;
    }

    try {
      const response = await api.post('/leaves/submit', {
        type,
        fromDate,
        toDate,
        reason
      });

      if (response.data.success) {
        alert('Leave request submitted successfully!');
        onBack();
      } else {
        alert('Failed to submit leave request. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting leave:', error);
      if (error.response && error.response.data && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert('Failed to submit leave request. Please check your connection.');
      }
    }
  };

  const title = type === 'ordinary' ? 'Ordinary Leave Application' : 'Emergency Leave Application';

  return (
    <section className="leave-form-section">
      <h2>{title}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fromDate">From Date *</label>
          <input
            type="date"
            id="fromDate"
            name="fromDate"
            value={formData.fromDate}
            onChange={handleChange}
            min={today}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="toDate">To Date *</label>
          <input
            type="date"
            id="toDate"
            name="toDate"
            value={formData.toDate}
            onChange={handleChange}
            min={today}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="reason">Reason *</label>
          <textarea
            id="reason"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            rows="4"
            placeholder="Provide a detailed reason for your leave request..."
            required
          />
        </div>
        <div className="button-group">
          <button type="button" onClick={onBack} className="btn-back">
            Back to Leave Options
          </button>
          <button type="submit" className="btn-submit">
            Submit Leave Request
          </button>
        </div>
      </form>
    </section>
  );
};

export default LeaveForm;
