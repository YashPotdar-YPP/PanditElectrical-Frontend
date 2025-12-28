import axios from 'axios';

const API_BASE_URL = 'https://panditelectrical-backend.onrender.com/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Workers
export const getWorkers = () => api.get('/workers/getWorkers');
export const createWorker = (data: any) => api.post('/workers/addWorker', data);
export const updateWorker = (id: string, data: any) => api.patch(`/workers/updateWorker/${id}`, data);
export const deleteWorker = (id: string) => api.delete(`/workers/deleteWorker/${id}`);

// Sites
export const getSites = () => api.get('/sites');
export const createSite = (data: any) => api.post('/sites', data);
export const updateSite = (id: string, data: any) => api.put(`/sites/${id}`, data);
export const deleteSite = (id: string) => api.delete(`/sites/${id}`);

// Attendance
export const getAttendance = () => api.get('/attendance/addAttendance');
export const markAttendance = (data: any) => api.post('/attendance', data);
export const updateAttendance = (id: string, data: any) => api.put(`/attendance/${id}`, data);
export const deleteAttendance = (id: string) => api.delete(`/attendance/${id}`);