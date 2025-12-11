import axios from 'axios';
import Cookies from 'js-cookie';

const api = axios.create({
    // Garanta que esta é a porta do seu Spring Boot (geralmente 8080)
    baseURL: 'http://localhost:8080',
    headers: {
        'Content-Type': 'application/json',
    },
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