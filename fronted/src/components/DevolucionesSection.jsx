import { useEffect } from 'react';
import { useLibraryStore } from '../store/libraryStore';
import { useAuthStore } from '../store/authStore';

export default function DevolucionesSection() {
  const { loans, fetchLoansData, isLoading, registerReturn } = useLibraryStore();
  const { user } = useAuthStore();
  
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchLoansData();
  }, [fetchLoansData]);

  const handleConfirmReturn = async (prestamoId, libroId) => {
    if (window.confirm('¿Confirmar la recepción de este libro?')) {
      await registerReturn(prestamoId, libroId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold" style={{ color: '#5C4033' }}>Gestión de Devoluciones</h2>
        {isAdmin && (
          <button className="font-bold px-6 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105 text-gray-900 border-2" style={{
            background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)',
            borderColor: '#5C4033'
          }}>
            + Registrar Devolución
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
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Usuario</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Libro</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Fecha Devolución</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Atraso</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Multa</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan="6" className="text-center py-4">Cargando devoluciones...</td></tr>
            ) : (
              loans.filter(l => l.estado !== 'DEVUELTO').map((prestamo) => (
                <tr key={prestamo._id} style={{ borderBottom: '2px solid #E8D7C3' }} className="transition-colors hover:bg-yellow-50">
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{prestamo.usuarioNombre}</td>
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{prestamo.libroTitulo}</td>
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>{prestamo.fechaDevolucion ? new Date(prestamo.fechaDevolucion).toLocaleDateString() : 'N/A'}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: '#FFCDD2', color: '#C62828' }}>
                      {prestamo.diasAtraso || 0}
                    </span>
                  </td>
                  <td className="px-6 py-4" style={{ color: '#5C4033' }}>${prestamo.multa || 0}</td>
                  <td className="px-6 py-4 space-x-3">
                    <button className="font-semibold transition-colors hover:text-yellow-700" style={{ color: '#5C4033' }}>Ver</button>
                    {isAdmin && (
                      <button 
                        onClick={() => handleConfirmReturn(prestamo._id, prestamo.libroId)}
                        className="font-semibold transition-colors hover:text-green-900" 
                        style={{ color: '#2E7D32' }}
                      >
                        Confirmar
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}