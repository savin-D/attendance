import React, { useState } from 'react';
import { feedbackService } from '../services/api';
import '../styles/forms.css';

function FeedbackForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    category: '',
    rating: 3,
    isAnonymous: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await feedbackService.createFeedback(formData);
      alert('Feedback submitted successfully!');
      setFormData({
        title: '',
        message: '',
        category: '',
        rating: 3,
        isAnonymous: false
      });
      onSubmit(response.data.feedback);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Give Feedback</h2>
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
            placeholder="Brief title for your feedback"
          />
        </div>

        <div className="form-group">
          <label>Feedback Message *</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="Share your feedback and suggestions"
            rows="5"
          ></textarea>
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select name="category" value={formData.category} onChange={handleChange} required>
            <option value="">Select a category</option>
            <option value="infrastructure">Infrastructure</option>
            <option value="food">Food & Canteen</option>
            <option value="academic">Academic</option>
            <option value="staff">Staff/Faculty</option>
            <option value="facilities">Facilities</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Rating (1-5) *</label>
          <div className="rating-group">
            {[1, 2, 3, 4, 5].map(rate => (
              <label key={rate} className="rating-option">
                <input
                  type="radio"
                  name="rating"
                  value={rate}
                  checked={formData.rating === rate}
                  onChange={handleChange}
                />
                {'⭐'.repeat(rate)}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group checkbox">
          <input
            type="checkbox"
            name="isAnonymous"
            id="isAnonymous"
            checked={formData.isAnonymous}
            onChange={handleChange}
          />
          <label htmlFor="isAnonymous">Submit as Anonymous</label>
        </div>

        <button type="submit" disabled={loading} className="btn-submit">
          {loading ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}

export default FeedbackForm;
