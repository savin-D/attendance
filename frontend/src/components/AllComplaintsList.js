import React, { useState } from 'react';
import '../styles/lists.css';

function AllComplaintsList({ complaints, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ status: '', resolution: '' });

  const handleEdit = (complaint) => {
    setEditingId(complaint._id);
    setEditData({ status: complaint.status, resolution: complaint.resolution || '' });
  };

  const handleSave = (id) => {
    onUpdate(id, editData.status, editData.resolution);
    setEditingId(null);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  if (complaints.length === 0) {
    return <p className="no-data">No complaints found</p>;
  }

  return (
    <div className="list-container">
      {complaints.map(complaint => (
        <div key={complaint._id} className="list-item complaint-item">
          {editingId === complaint._id ? (
            <div className="edit-form">
              <div className="form-group">
                <label>Status</label>
                <select value={editData.status} onChange={(e) => setEditData({...editData, status: e.target.value})}>
                  <option value="open">Open</option>
                  <option value="in-progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Resolution</label>
                <textarea
                  value={editData.resolution}
                  onChange={(e) => setEditData({...editData, resolution: e.target.value})}
                  placeholder="Enter resolution details"
                ></textarea>
              </div>
              <div className="button-group">
                <button onClick={() => handleSave(complaint._id)} className="btn-save">Save</button>
                <button onClick={handleCancel} className="btn-cancel">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="item-header">
                <h3>{complaint.title}</h3>
                <span className={`status status-${complaint.status}`}>{complaint.status}</span>
              </div>
              <p className="item-description">{complaint.description}</p>
              <div className="item-meta">
                <span className="badge">Category: {complaint.category}</span>
                <span className="badge">Location: {complaint.location}</span>
                <span className={`badge priority priority-${complaint.priority}`}>Priority: {complaint.priority}</span>
                <span className="badge">By: {complaint.submittedBy?.name}</span>
              </div>
              {complaint.resolution && (
                <div className="resolution">
                  <strong>Resolution:</strong> {complaint.resolution}
                </div>
              )}
              <div className="item-footer">
                <small>Submitted: {new Date(complaint.createdAt).toLocaleDateString()}</small>
                <button onClick={() => handleEdit(complaint)} className="btn-edit">Edit Status</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default AllComplaintsList;
