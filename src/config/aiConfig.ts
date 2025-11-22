// AI Configuration
// API ключ должен быть в переменных окружения VITE_OPENAI_API_KEY
export const AI_CONFIG = {
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  model: import.meta.env.VITE_AI_MODEL || 'gpt-4',
  baseUrl: 'https://api.openai.com/v1',
  analysisFrequency: parseInt(import.meta.env.VITE_AI_ANALYSIS_FREQUENCY || '24'), // hours
  maxTokens: 1000,
  temperature: 0.7
};

export default AI_CONFIG;
