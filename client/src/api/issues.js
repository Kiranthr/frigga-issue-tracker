import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export const fetchIssues = (params) => api.get('/issues', { params }).then((r) => r.data);
export const fetchStats = () => api.get('/issues/stats/summary').then((r) => r.data);
export const createIssue = (data) => api.post('/issues', data).then((r) => r.data);
export const updateIssue = (id, data) => api.put(`/issues/${id}`, data).then((r) => r.data);
export const deleteIssue = (id) => api.delete(`/issues/${id}`).then((r) => r.data);

// Turns an Axios error into a readable message
export const errorMessage = (err) => {
  const data = err.response?.data;
  if (data?.errors?.length) return data.errors.join('. ');
  return data?.message || 'Cannot reach the server. Is the backend running?';
};
