import axios from 'axios';

// Use same-origin API in production (Vercel) unless explicitly overridden.
export const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE
});

export const toAbsoluteAssetUrl = (url = '') => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return API_BASE ? `${API_BASE}${url}` : url;
};

export default api;
