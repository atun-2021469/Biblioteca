import axios from 'axios';

// Instancia configurada para Auth
export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_URL,
});

// Instancia para el Catálogo y Transacciones
export const libraryApi = axios.create({
  baseURL: import.meta.env.VITE_LIBRARY_URL,
});

// Instancia para Analítica
export const statisticsApi = axios.create({
  baseURL: import.meta.env.VITE_STATISTICS_URL,
});

// Interceptor centralizado para inyectar JWT en peticiones protegidas
const authInterceptor = (config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

authApi.interceptors.request.use(authInterceptor);
libraryApi.interceptors.request.use(authInterceptor);
statisticsApi.interceptors.request.use(authInterceptor);