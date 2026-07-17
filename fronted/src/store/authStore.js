import { create } from 'zustand';
import { authApi } from '../api/axiosConfig';

// Función para obtener el usuario de forma segura y evitar errores de parseo
const getStoredUser = () => {
  try {
    const data = localStorage.getItem('user_data');
    if (!data || data === "undefined") return null;
    return JSON.parse(data);
  } catch (e) {
    console.error("Error al recuperar usuario del almacenamiento:", e);
    return null;
  }
};

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('jwt_token') || null,
  isAuthenticated: !!localStorage.getItem('jwt_token'),
  user: getStoredUser(), 
  isLoading: false,
  error: null,

  login: async (correo, contrasenia) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.post('/login', { correo, contrasenia });
      
      // DEPURACIÓN: Esto te dirá qué es lo que realmente devuelve tu backend
      console.log("Respuesta completa del backend:", response.data);
      
      const token = response.data?.token;
      // Ajustamos para capturar el usuario. Asegúrate de que el backend envíe el role aquí.
      const user = response.data?.user || response.data?.data?.user; 
      
      if(token && user) {
        localStorage.setItem('jwt_token', token);
        localStorage.setItem('user_data', JSON.stringify(user));
        set({ token, user, isAuthenticated: true, isLoading: false });
        return true;
      }
      
      set({ error: 'La respuesta del servidor no contiene los datos de usuario esperados', isLoading: false });
      return false;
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
    localStorage.removeItem('user_data');
    set({ token: null, user: null, isAuthenticated: false });
  }
}));