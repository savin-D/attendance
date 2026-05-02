import React, { useState } from 'react';
import { complaintService } from '../services/api';
import '../styles/forms.css';

function ComplaintForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    attachments: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await complaintService.createComplaint(formData);
      alert('Complaint submitted successfully!');
      setFormData({
        title: '',
        description: '',
        category: '',
        location: '',
        attachments: ''
      });
      onSubmit(response.data.complaint);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>File a Complaint</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Brief title of your complaint"
          />
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            placeholder="Detailed description of your complaint"
            rows="5"
          ></textarea>
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select a category</option>
            <option value="infrastructure">Infrastructure</option>
            <option value="hygiene">Hygiene</option>
            <option value="food">Food & Canteen</option>
            <option value="security">Security</option>
            <option value="academic">Academic</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Location *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            placeholder="Where is this issue located?"
          />
        </div>

        <div className="form-group">
          <label>Attachments (Optional)</label>
          <input
            type="text"
            name="attachments"
            value={formData.attachments}
            onChange={handleChange}
            placeholder="Describe any attachments (e.g., photo description)"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </form>
    </div>
  );
}

export default ComplaintForm;
