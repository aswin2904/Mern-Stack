import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:5000' : '')
});

api.interceptors.request.use((config) => {
  try {
    const stored = JSON.parse(localStorage.getItem('user'));
    if (stored?.token) {
      config.headers.Authorization = `Bearer ${stored.token}`;
    }
  } catch {
    localStorage.removeItem('user');
  }
  return config;
});

export default api;