import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

const api = axios.create({ baseURL: API_BASE });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
export const auth = {
  register: (payload) => api.post('/api/auth/register', payload).then(r => r.data),
  login: (payload) => api.post('/api/auth/login', payload).then(r => r.data)
};
export const transactions = {
  list: (params) => api.get('/api/transactions', { params }).then(r => r.data),
  create: (payload) => api.post('/api/transactions', payload).then(r => r.data),
  remove: (id) => api.delete(`/api/transactions/${id}`).then(r => r.data),
  summary: (params) => api.get('/api/transactions/summary', { params }).then(r => r.data),
  monthly: () => api.get('/api/transactions/monthly').then(r => r.data)
};
