import { atom } from 'jotai';
import { tokenAtom } from './authAtoms';
import axios from 'axios';

const BASE_URL = "YOUR_BASE_URL"; // Replace with your actual API base URL

// Create axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor to add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.authorization = `Bearer ${JSON.parse(token)}`;
  }
  return config;
});

// API call atoms
export const superAdminLoginAtom = atom(
  null,
  async (get, set, credentials) => {
    try {
      const response = await apiClient.post('/super_admin/login', credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);

// Loading state atoms
export const loginLoadingAtom = atom(false);

// Generic API atom for making authenticated requests
export const apiRequestAtom = atom(
  null,
  async (get, set, { method, url, data = null }) => {
    try {
      const response = await apiClient({
        method,
        url,
        data
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);