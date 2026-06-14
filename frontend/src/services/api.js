import axios from 'axios';

// In dev, Vite proxies /api → localhost:5000
// In prod, set VITE_API_URL in your frontend .env
const BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL: BASE });

export const getQuestions = () => api.get('/career/questions');
export const analyzeCareer = (answers) => api.post('/career/analyze', { answers });
