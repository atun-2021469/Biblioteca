import { create } from 'zustand';
import { libraryApi } from '../api/axiosConfig';

export const useLibraryStore = create((set) => ({
  books: [],
  loans: [],
  isLoading: false,
  error: null,

  fetchBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await libraryApi.get('/books');
      set({ books: response.data.data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createBook: async (bookData) => {
    try {
      const response = await libraryApi.post('/books', bookData);
      set((state) => ({ books: [...state.books, response.data.data] }));
      return true;
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },

  updateBook: async (id, bookData) => {
    try {
      const response = await libraryApi.put(`/books/${id}`, bookData);
      set((state) => ({
        books: state.books.map((b) => (b._id === id ? response.data.data : b)),
      }));
      return true;
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },

  deleteBook: async (id) => {
    try {
      await libraryApi.delete(`/books/${id}`);
      set((state) => ({
        books: state.books.filter((b) => b._id !== id),
      }));
      return true;
    } catch (error) {
      set({ error: error.message });
      return false;
    }
  },

  // ESTA ES LA FUNCIÓN QUE TE FALTA Y CAUSA EL ERROR
  fetchLoansData: async () => {
    set({ isLoading: true });
    try {
      const response = await libraryApi.get('/internal/loans-data');
      set({ loans: response.data.data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  registerLoan: async (libroId) => {
    try {
      const response = await libraryApi.post('/loans', { libroId });
      set((state) => ({
        books: state.books.map(b => b._id === libroId ? { ...b, disponible: false } : b),
        loans: [...state.loans, response.data.data]
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      return false;
    }
  },

  registerReturn: async (prestamoId, libroId) => {
    try {
      await libraryApi.post('/returns', { prestamoId });
      set((state) => ({
        books: state.books.map(b => b._id === libroId ? { ...b, disponible: true } : b),
        loans: state.loans.map(l => l._id === prestamoId ? { ...l, estado: 'DEVUELTO' } : l)
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message });
      return false;
    }
  }
}));