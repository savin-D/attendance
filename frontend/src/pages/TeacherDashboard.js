import React, { useState, useEffect } from 'react';
import { complaintService, feedbackService } from '../services/api';
import AllComplaintsList from '../components/AllComplaintsList';
import AllFeedbackList from '../components/AllFeedbackList';
import '../styles/dashboard.css';

function TeacherDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('all-complaints');
  const [complaints, setComplaints] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAllComplaints = async () => {
    try {
      setLoading(true);
      const response = await complaintService.getAllComplaints();
      setComplaints(response.data.complaints);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllFeedback = async () => {
    try {
      setLoading(true);
      const response = await feedbackService.getAllFeedback();
      setFeedback(response.data.feedback);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'all-complaints') {
      fetchAllComplaints();
    } else if (activeTab === 'all-feedback') {
      fetchAllFeedback();
    }
  }, [activeTab]);

  const handleComplaintUpdate = async (id, status, resolution) => {
    try {
      await complaintService.updateComplaint(id, { status, resolution });
      const updatedComplaints = complaints.map(c =>
        c._id === id ? { ...c, status, resolution } : c
      );
      setComplaints(updatedComplaints);
    } catch (error) {
      console.error('Error updating complaint:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <p>Role: {user.role} | Department: {user.department}</p>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab ${activeTab === 'all-complaints' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-complaints')}
        >
          All Complaints
        </button>
        <button
          className={`tab ${activeTab === 'all-feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-feedback')}
        >
          All Feedback
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'all-complaints' && (
          <div>
            <h2>All Complaints</h2>
            {loading ? <p>Loading...</p> : (
              <AllComplaintsList complaints={complaints} onUpdate={handleComplaintUpdate} />
            )}
          </div>
        )}

        {activeTab === 'all-feedback' && (
          <div>
            <h2>All Feedback</h2>
            {loading ? <p>Loading...</p> : (
              <AllFeedbackList feedback={feedback} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TeacherDashboard;
