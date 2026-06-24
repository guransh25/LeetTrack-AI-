import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 45000,
  headers: { 'Content-Type': 'application/json' },
});

// Normalize all errors to plain Error objects with helpful messages
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message =
      err.response?.data?.error ||
      (err.code === 'ECONNABORTED' ? 'Request timed out. The AI is taking too long — please try again.' :
       err.code === 'ERR_NETWORK'  ? 'Cannot reach the backend. Is the server running on port 5000?' :
       err.message || 'An unexpected error occurred');
    return Promise.reject(new Error(message));
  }
);

export const profileAPI  = { fetch: (username) => api.get(`/api/profile/${username}`) };
export const analyzeAPI  = { run:      (profileData) => api.post('/api/analyze', { profileData }) };
export const roadmapAPI  = { generate: (profileData) => api.post('/api/roadmap', { profileData }) };
export const resumeAPI   = { generate: (profileData) => api.post('/api/resume-bullets', { profileData }) };
export const weaknessAPI = { analyze:  (profileData) => api.post('/api/weakness', { profileData }) };

export default api;
