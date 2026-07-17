import { create } from 'zustand';
import { authApi } from '../api/axiosConfig';

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('jwt_token') || null,
  isAuthenticated: !!localStorage.getItem('jwt_token'),
  isLoading: false,
  error: null,

  login: async (correo, contrasenia) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.post('/login', { correo, contrasenia });
      // Extrae el token dependiendo de la estructura exacta de tu backend
      const token = response.data?.token || response.data?.data?.token; 
      
      if(token) localStorage.setItem('jwt_token', token);
      set({ token, isAuthenticated: true, isLoading: false });
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error al conectar con el servidor';
      set({ error: errorMsg, isLoading: false, isAuthenticated: false });
      return false;
    }
  },

  register: async (nombre, correo, contrasenia) => {
    set({ isLoading: true, error: null });
    try {
      await authApi.post('/register', { nombre, correo, contrasenia });
      set({ isLoading: false });
      return true;
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Error al crear la cuenta';
      set({ error: errorMsg, isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('jwt_token');
    set({ token: null, isAuthenticated: false });
  }
}));