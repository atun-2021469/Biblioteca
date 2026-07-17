import { useEffect } from 'react';
import { useLibraryStore } from '../store/libraryStore';
import { useAuthStore } from '../store/authStore';

export default function LibrosSection() {
  const { books, fetchBooks, createBook, updateBook, deleteBook, isLoading } = useLibraryStore();
  const { user } = useAuthStore();
  
  // LOGICA: Verificación de rol
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const handleAdd = async () => {
    const titulo = prompt("Título del libro:");
    const autor = prompt("Autor:");
    const categoria = prompt("Categoría:");
    const anio = prompt("Año:");

    if (titulo && autor) {
      await createBook({ titulo, autor, categoria, anio: Number(anio) });
      fetchBooks();
    }
  };

  const handleEdit = async (book) => {
    const newTitulo = prompt("Nuevo título:", book.titulo);
    if (newTitulo) {
      await updateBook(book._id, { ...book, titulo: newTitulo });
      fetchBooks();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Eliminar este libro permanentemente?')) {
      await deleteBook(id);
      fetchBooks();
    }
  };

  return (
    <div className="space-y-6">
      {/* BLOQUE DE DEBUG: Esto te dirá qué está viendo tu sistema */}
      <div className="p-2 bg-gray-200 text-xs rounded mb-4">
        Debug: Usuario logueado: {user?.nombre} | Rol detectado: <strong>{user?.role || 'No definido'}</strong>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold" style={{ color: '#5C4033' }}>Gestión de Libros</h2>
        
        {isAdmin && (
          <button 
            onClick={handleAdd}
            className="font-bold px-6 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105 text-gray-900 border-2" 
            style={{
              background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)',
              borderColor: '#5C4033'
            }}
          >
            + Agregar Libro
          </button>
        )}
      </div>

      <div className="rounded-lg shadow-lg overflow-hidden border-2" style={{
        background: 'linear-gradient(135deg, #FFFBF5 0%, #FAF6F1 100%)',
        borderColor: '#5C4033'
      }}>
        <table className="w-full">
          <thead style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #C9A227 100%)', borderBottom: '3px solid #5C4033' }}>
            <tr>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Título</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Autor</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Categoría</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Disponibilidad</th>
              {isAdmin && <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={isAdmin ? 5 : 4} className="text-center py-4">Cargando...</td></tr>
            ) : (
              books.map((book) => (
                <tr key={book._id} style={{ borderBottom: '2px solid #E8D7C3' }} className="transition-colors hover:bg-yellow-50">
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{book.titulo}</td>
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{book.autor}</td>
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{book.categoria}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${book.disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {book.disponible ? 'Disponible' : 'Prestado'}
                    </span>
                  </td>
                  
                  {isAdmin && (
                    <td className="px-6 py-4 space-x-3">
                      <button onClick={() => handleEdit(book)} className="font-semibold transition-colors hover:text-yellow-700" style={{ color: '#5C4033' }}>Editar</button>
                      <button onClick={() => handleDelete(book._id)} className="font-semibold transition-colors hover:text-red-900" style={{ color: '#8B0000' }}>Eliminar</button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}