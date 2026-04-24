import axios from 'axios';
import useAuthStore from '../store/authStore';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  withCredentials: true,
});

// Request interceptor — authentication is handled via httpOnly cookie (withCredentials: true)
axiosInstance.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().clearClientSession();
      const reqUrl = String(error.config?.url || '');
      // Let callers (e.g. ProtectedRoute) handle 401 on session probe without hard redirect
      if (!reqUrl.includes('/auth/session') && !window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
