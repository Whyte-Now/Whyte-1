import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance with base URL
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to include auth token in headers
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth services
export const authService = {
  register: (userData) => api.post('/auth/register', userData),
  login: (email, password) => api.post('/auth/login', { email, password }),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    return api.get('/auth/logout');
  },
  getCurrentUser: () => api.get('/auth/me'),
  updateProfile: (userId, userData) => api.put(`/users/${userId}`, userData)
};

// Subject services
export const subjectService = {
  getAllSubjects: (params) => api.get('/subjects', { params }),
  getSubject: (id) => api.get(`/subjects/${id}`)
};

// Tutor services
export const tutorService = {
  getAllTutors: (params) => api.get('/tutors', { params }),
  getTutor: (id) => api.get(`/tutors/${id}`)
};

// AI services
export const aiService = {
  getTutorResponse: (data) => api.post('/ai/tutor-response', data),
  generateQuiz: (data) => api.post('/ai/generate-quiz', data),
  analyzeAnswer: (data) => api.post('/ai/analyze-answer', data)
};

// Export all services as a single object
const services = {
  auth: authService,
  subjects: subjectService,
  tutors: tutorService,
  ai: aiService,
  users: {
    updateUser: (userId, userData) => api.put(`/users/${userId}`, userData),
    getUser: (userId) => api.get(`/users/${userId}`),
    getAllUsers: (params) => api.get('/users', { params })
  }
};

export default services;