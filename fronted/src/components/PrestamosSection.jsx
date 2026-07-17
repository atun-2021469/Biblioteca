export default function PrestamosSection() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold" style={{ color: '#5C4033' }}>Gestión de Préstamos</h2>
        <button className="font-bold px-6 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105 text-gray-900 border-2" style={{
          background: 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)',
          borderColor: '#5C4033'
        }}>
          + Nuevo Préstamo
        </button>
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
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Fecha Préstamo</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Vencimiento</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Estado</th>
              <th className="px-6 py-4 text-left font-bold" style={{ color: '#5C4033' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '2px solid #E8D7C3' }} className="transition-colors hover:bg-yellow-50">
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>Juan García</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>El Quijote</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-01-15</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-02-15</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: '#C8E6C9', color: '#2E7D32' }}>Activo</span>
              </td>
              <td className="px-6 py-4 space-x-3">
                <button className="font-semibold transition-colors" style={{ color: '#5C4033' }}>Ver</button>
                <button className="font-semibold transition-colors" style={{ color: '#8B0000' }}>Cancelar</button>
              </td>
            </tr>
            <tr style={{ borderBottom: '2px solid #E8D7C3' }} className="transition-colors hover:bg-yellow-50">
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>María López</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>Cien años de soledad</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-01-20</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-02-20</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: '#FFE0B2', color: '#E65100' }}>Próximo a vencer</span>
              </td>
              <td className="px-6 py-4 space-x-3">
                <button className="font-semibold transition-colors" style={{ color: '#5C4033' }}>Ver</button>
                <button className="font-semibold transition-colors" style={{ color: '#8B0000' }}>Cancelar</button>
              </td>
            </tr>
            <tr className="transition-colors hover:bg-yellow-50">
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>Carlos Ruiz</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>1984</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-01-10</td>
              <td className="px-6 py-4" style={{ color: '#5C4033' }}>2024-02-10</td>
              <td className="px-6 py-4">
                <span className="px-3 py-1 rounded-full text-sm font-bold" style={{ background: '#FFCDD2', color: '#C62828' }}>Vencido</span>
              </td>
              <td className="px-6 py-4 space-x-3">
                <button className="font-semibold transition-colors" style={{ color: '#5C4033' }}>Ver</button>
                <button className="font-semibold transition-colors" style={{ color: '#8B0000' }}>Cancelar</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
