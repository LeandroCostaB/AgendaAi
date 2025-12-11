import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
  // Ajuste para a URL onde seu backend está rodando (Spring Boot ou Node)
  baseURL: 'http://localhost:8080',
});

// Interceptor: Antes de cada requisição, verifica se tem token e anexa
api.interceptors.request.use((config) => {
  const token = Cookies.get('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;