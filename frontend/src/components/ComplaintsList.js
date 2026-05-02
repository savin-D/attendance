import React from 'react';
import { complaintService } from '../services/api';
import '../styles/lists.css';

function ComplaintsList({ complaints, onDelete, viewOnly }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await complaintService.deleteComplaint(id);
        onDelete(id);
      } catch (error) {
        alert('Failed to delete complaint');
      }
    }
  };

  if (complaints.length === 0) {
    return <p className="no-data">No complaints found</p>;
  }

  return (
    <div className="list-container">
      {complaints.map(complaint => (
        <div key={complaint._id} className="list-item complaint-item">
          <div className="item-header">
            <h3>{complaint.title}</h3>
            <span className={`status status-${complaint.status}`}>{complaint.status}</span>
          </div>
          <p className="item-description">{complaint.description}</p>
          <div className="item-meta">
            <span className="badge">Category: {complaint.category}</span>
            <span className="badge">Location: {complaint.location}</span>
            <span className={`badge priority priority-${complaint.priority}`}>Priority: {complaint.priority}</span>
          </div>
          {complaint.resolution && (
            <div className="resolution">
              <strong>Resolution:</strong> {complaint.resolution}
            </div>
          )}
          <div className="item-footer">
            <small>Submitted: {new Date(complaint.createdAt).toLocaleDateString()}</small>
            {!viewOnly && (
              <button onClick={() => handleDelete(complaint._id)} className="btn-delete">Delete</button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ComplaintsList;
