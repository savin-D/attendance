import React from 'react';
import { feedbackService } from '../services/api';
import '../styles/lists.css';

function FeedbackList({ feedback, onDelete }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await feedbackService.deleteFeedback(id);
        onDelete(id);
      } catch (error) {
        alert('Failed to delete feedback');
      }
    }
  };

  if (feedback.length === 0) {
    return <p className="no-data">No feedback found</p>;
  }

  return (
    <div className="list-container">
      {feedback.map(item => (
        <div key={item._id} className="list-item feedback-item">
          <div className="item-header">
            <h3>{item.title}</h3>
            <span className="rating">{'⭐'.repeat(item.rating)}</span>
          </div>
          <p className="item-description">{item.message}</p>
          <div className="item-meta">
            <span className="badge">Category: {item.category}</span>
            {item.isAnonymous && <span className="badge anonymous">Anonymous</span>}
          </div>
          <div className="item-footer">
            <small>Submitted: {new Date(item.createdAt).toLocaleDateString()}</small>
            <button onClick={() => handleDelete(item._id)} className="btn-delete">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FeedbackList;
