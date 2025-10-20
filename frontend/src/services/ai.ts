
import api from './api';

export const getAISuggestion = async (prompt: string) => {
  const { data } = await api.post('/ai-suggest', { prompt });
  return data; // { suggestion: string }
};
