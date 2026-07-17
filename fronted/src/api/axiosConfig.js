import axios from 'axios';

// Instancia configurada para Auth
export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_URL,
});

// Interceptor para inyectar JWT en futuras peticiones protegidas
authApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});