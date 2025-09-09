import axios from 'axios';

const API_BASE_URL = process.env.API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
};

export const gameAPI = {
  getPrizes: () => api.get('/prizes'),
  spin: () => api.post('/spin'),
  getWins: () => api.get('/wins'),
};

export default api;