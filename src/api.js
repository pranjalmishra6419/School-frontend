import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';
export const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://localhost:5173';

export const publicApi = axios.create({
  baseURL: API_URL,
});

export const resolveMediaUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  return `${SERVER_URL}${url.startsWith('/') ? url : `/${url}`}`;
};
