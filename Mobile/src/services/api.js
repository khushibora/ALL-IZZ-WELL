import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '@env';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');
    }
    return Promise.reject(error);
  }
);

// Auth API methods
export const authAPI = {
  login: async (username, password) => {
    const response = await api.post('/api/v1/auth/admin/login', {
      username,
      password,
    });
    return response.data;
  },

  register: async (email, password, phoneNumber, college) => {
    const response = await api.post('/api/v1/auth/admin/register', {
      email,
      password,
      phoneNumber,
      college,
    });
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/api/v1/auth/admin/logout');
    return response.data;
  },
};

// Dashboard API methods
export const dashboardAPI = {
  getDashboard: async () => {
    const response = await api.get('/api/v1/dashboards');
    return response.data;
  },
};

export default api;

