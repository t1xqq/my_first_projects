import axios from 'axios';

const client = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Интерцептор запросов — можно добавить JWT
client.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Интерцептор ответов — нормализация ошибок
client.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'Неизвестная ошибка';
    if (error.response) {
      message = error.response.data?.error
        || `Ошибка ${error.response.status}`;
    } else if (error.request) {
      message = 'Сервер не отвечает. Проверьте подключение.';
    } else {
      message = error.message;
    }
    return Promise.reject(new Error(message));
  }
);

export default client;