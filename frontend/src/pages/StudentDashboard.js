import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintService, feedbackService } from '../services/api';
import ComplaintForm from '../components/ComplaintForm';
import FeedbackForm from '../components/FeedbackForm';
import ComplaintsList from '../components/ComplaintsList';
import FeedbackList from '../components/FeedbackList';
import '../styles/dashboard.css';

function StudentDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('complaints');
  const [complaints, setComplaints] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const response = await complaintService.getMyComplaints();
      setComplaints(response.data.complaints);
    } catch (error) {
      console.error('Error fetching complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const response = await feedbackService.getMyFeedback();
      setFeedback(response.data.feedback);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'complaints') {
      fetchComplaints();
    } else {
      fetchFeedback();
    }
  }, [activeTab]);

  const handleComplaintSubmit = (newComplaint) => {
    setComplaints([newComplaint, ...complaints]);
    setActiveTab('my-complaints');
  };

  const handleFeedbackSubmit = (newFeedback) => {
    setFeedback([newFeedback, ...feedback]);
    setActiveTab('my-feedback');
  };

  const handleDeleteComplaint = (id) => {
    setComplaints(complaints.filter(c => c._id !== id));
  };

  const handleDeleteFeedback = (id) => {
    setFeedback(feedback.filter(f => f._id !== id));
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user.name}</h1>
        <p>Role: {user.role} | Department: {user.department}</p>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab ${activeTab === 'file-complaint' ? 'active' : ''}`}
          onClick={() => setActiveTab('file-complaint')}
        >
          File Complaint
        </button>
        <button
          className={`tab ${activeTab === 'my-complaints' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-complaints')}
        >
          My Complaints
        </button>
        <button
          className={`tab ${activeTab === 'give-feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('give-feedback')}
        >
          Give Feedback
        </button>
        <button
          className={`tab ${activeTab === 'my-feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-feedback')}
        >
          My Feedback
        </button>
        <button
          className={`tab ${activeTab === 'all-complaints' ? 'active' : ''}`}
          onClick={() => setActiveTab('all-complaints')}
        >
          All Complaints
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'file-complaint' && (
          <ComplaintForm onSubmit={handleComplaintSubmit} />
        )}

        {activeTab === 'my-complaints' && (
          <div>
            <h2>My Complaints</h2>
            {loading ? <p>Loading...</p> : (
              <ComplaintsList complaints={complaints} onDelete={handleDeleteComplaint} />
            )}
          </div>
        )}

        {activeTab === 'give-feedback' && (
          <FeedbackForm onSubmit={handleFeedbackSubmit} />
        )}

        {activeTab === 'my-feedback' && (
          <div>
            <h2>My Feedback</h2>
            {loading ? <p>Loading...</p> : (
              <FeedbackList feedback={feedback} onDelete={handleDeleteFeedback} />
            )}
          </div>
        )}

        {activeTab === 'all-complaints' && (
          <div>
            <h2>All Complaints</h2>
            {loading ? <p>Loading...</p> : (
              <ComplaintsList complaints={complaints} onDelete={handleDeleteComplaint} viewOnly={true} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
