import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api/', // Django API base URL
});

// Add JWT token automatically if present
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
