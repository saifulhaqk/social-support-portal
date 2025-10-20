
import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// Mock submit endpoint
export const submitApplication = async (payload: any) => {
  const { data } = await api.post('/submit', payload);
  return data;
};

export default api;
