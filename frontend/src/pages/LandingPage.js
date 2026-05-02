import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/landing.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1>College Feedback & Complaint System</h1>
        <p>Help improve our college facilities by sharing your feedback and complaints</p>

        <div className="landing-options">
          <div className="option-card">
            <h2>Student</h2>
            <p>Submit complaints and feedback about college facilities</p>
            <Link to="/student/login" className="btn-primary">Student Login</Link>
            <Link to="/student/register" className="btn-secondary">Student Register</Link>
          </div>

          <div className="option-card">
            <h2>Teacher</h2>
            <p>Review and manage complaints and feedback from students</p>
            <Link to="/teacher/login" className="btn-primary">Teacher Login</Link>
            <Link to="/teacher/register" className="btn-secondary">Teacher Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
