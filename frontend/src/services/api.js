import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5050/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth services
export const authService = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getCurrentUser: () => API.get('/auth/me')
};

// Complaint services
export const complaintService = {
  createComplaint: (data) => API.post('/complaints', data),
  getAllComplaints: () => API.get('/complaints'),
  getMyComplaints: () => API.get('/complaints/my-complaints'),
  getComplaint: (id) => API.get(`/complaints/${id}`),
  updateComplaint: (id, data) => API.put(`/complaints/${id}`, data),
  deleteComplaint: (id) => API.delete(`/complaints/${id}`)
};

// Feedback services
export const feedbackService = {
  createFeedback: (data) => API.post('/feedback', data),
  getAllFeedback: () => API.get('/feedback'),
  getMyFeedback: () => API.get('/feedback/my-feedback'),
  getFeedback: (id) => API.get(`/feedback/${id}`),
  deleteFeedback: (id) => API.delete(`/feedback/${id}`)
};

export default API;
