import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000',
});

export const getProjects = () => api.get('/projects/');
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post('/projects/', data);
export const generateEstimate = (id) => api.post(`/projects/${id}/generate-estimate/`);
export const generateSchedule = (id) => api.post(`/projects/${id}/generate-schedule/`);
export const generateResources = (id) => api.post(`/projects/${id}/generate-resources/`);
export const getEstimates = (id) => api.get(`/projects/${id}/estimates`);
export const getSchedules = (id) => api.get(`/projects/${id}/schedules`);
export const getResources = (id) => api.get(`/projects/${id}/resources`);

export default api;
