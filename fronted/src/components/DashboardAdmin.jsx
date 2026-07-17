import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import LibrosSection from './LibrosSection';
import PrestamosSection from './PrestamosSection';
import DevolucionesSection from './DevolucionesSection';

export default function DashboardAdmin() {
  const [activeTab, setActiveTab] = useState('libros');
  const { logout, user } = useAuthStore();

  const tabs = [
    { id: 'libros', label: 'Gestión de Libros' },
    { id: 'prestamos', label: 'Control de Préstamos' },
    { id: 'devoluciones', label: 'Validación de Devoluciones' },
  ];

  return (
    <div className="min-h-screen" style={{
      backgroundImage: 'linear-gradient(135deg, #F5E6D3 0%, #E8D7C3 100%)',
      backgroundAttachment: 'fixed'
    }}>
      {/* Header Admin */}
      <header className="shadow-2xl" style={{ background: '#4A3428', borderBottom: '4px solid #D4AF37' }}>
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white">Panel Administrativo</h1>
            <p className="text-yellow-200 text-sm italic">Bienvenido, Admin: {user?.nombre}</p>
          </div>
          <button
            onClick={logout}
            className="px-6 py-2 bg-red-800 text-white rounded font-bold hover:bg-red-900 transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-4 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2 rounded font-bold transition-colors ${
                activeTab === tab.id ? 'bg-[#D4AF37] text-white' : 'bg-[#E8D7C3] text-[#5C4033]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white p-8 rounded shadow-xl border border-[#5C4033]">
          {activeTab === 'libros' && <LibrosSection />}
          {activeTab === 'prestamos' && <PrestamosSection />}
          {activeTab === 'devoluciones' && <DevolucionesSection />}
        </div>
      </main>
    </div>
  );
}