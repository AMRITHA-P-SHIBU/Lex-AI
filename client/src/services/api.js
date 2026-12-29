import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'lexai_token_v1';
export const USER_STORAGE_KEY = 'lexai_user_v1';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      window.dispatchEvent(new Event('lexai:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export function getApiError(error, fallback = 'Something went wrong.') {
  return error.response?.data?.message || fallback;
}

export default api;
