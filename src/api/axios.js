import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => {
    // Detect if API returned HTML instead of JSON (common SPA fallback issue)
    if (
      typeof response.data === 'string' &&
      response.data.trim().startsWith('<')
    ) {
      return Promise.reject(new Error('Invalid API response: Received HTML instead of JSON.'));
    }
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
