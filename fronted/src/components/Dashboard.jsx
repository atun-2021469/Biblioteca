import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import LibrosSection from './LibrosSection';
import PrestamosSection from './PrestamosSection';
import DevolucionesSection from './DevolucionesSection';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('libros');
  const { logout } = useAuthStore();

  const tabs = [
    { id: 'libros', label: 'Libros', icon: '📚' },
    { id: 'prestamos', label: 'Préstamos', icon: '📤' },
    { id: 'devoluciones', label: 'Devoluciones', icon: '📥' },
  ];

  return (
    <div className="min-h-screen" style={{
      backgroundImage: `
        radial-gradient(ellipse at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
        radial-gradient(ellipse at 80% 80%, rgba(92, 64, 51, 0.08) 0%, transparent 50%),
        linear-gradient(135deg, #F5E6D3 0%, #EDD5BF 25%, #F0DCC5 50%, #E8D7C3 75%, #F5E6D3 100%)
      `,
      backgroundAttachment: 'fixed',
      backgroundSize: '100% 100%, 100% 100%, 100% 100%',
      position: 'relative'
    }}>
      {/* Overlay de textura antigua tipo pergamino */}
      <div className="fixed inset-0 opacity-20 pointer-events-none" style={{
        backgroundImage: `
          repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(92, 64, 51, 0.03) 2px, rgba(92, 64, 51, 0.03) 4px),
          repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(92, 64, 51, 0.02) 2px, rgba(92, 64, 51, 0.02) 4px),
          url("data:image/svg+xml,%3Csvg width='200' height='200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='3' seed='2' /%3E%3C/filter%3E%3Crect width='200' height='200' fill='%23D4AF37' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")
        `,
        backgroundSize: '100%, 100%, 300px 300px'
      }}></div>

      {/* Bordes decorativos tipo pergamino en las esquinas */}
      <div className="fixed inset-0 pointer-events-none" style={{
        backgroundImage: `
          linear-gradient(to right, rgba(92, 64, 51, 0.15) 0%, transparent 50px),
          linear-gradient(to left, rgba(92, 64, 51, 0.15) 0%, transparent 50px),
          linear-gradient(to bottom, rgba(92, 64, 51, 0.1) 0%, transparent 40px),
          linear-gradient(to top, rgba(92, 64, 51, 0.1) 0%, transparent 40px)
        `
      }}></div>

      {/* Header */}
      <header className="relative z-10 shadow-2xl" style={{
        background: 'linear-gradient(135deg, #5C4033 0%, #7A5C3E 50%, #5C4033 100%)',
        borderBottom: '4px solid #D4AF37'
      }}>
        <div className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>Gestor de Biblioteca</h1>
            <p className="text-yellow-100 text-sm mt-2 font-serif">Administración de libros, préstamos y devoluciones</p>
          </div>
          <button
            onClick={logout}
            className="font-bold px-8 py-3 rounded-lg shadow-lg transition-all transform hover:scale-105 text-white"
            style={{
              background: 'linear-gradient(135deg, #8B0000 0%, #B22222 100%)',
              border: '2px solid #5C4033'
            }}
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenedor principal */}
      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Navegación de tabs */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105 shadow-lg border-2 ${
                activeTab === tab.id
                  ? 'text-gray-900 border-yellow-600'
                  : 'text-gray-800 border-yellow-100 hover:border-yellow-400'
              }`}
              style={{
                background: activeTab === tab.id 
                  ? 'linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%)'
                  : 'linear-gradient(135deg, #F5E6D3 0%, #E8D7C3 100%)'
              }}
            >
              <span className="mr-2 text-xl">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Contenido de las secciones */}
        <div className="rounded-lg shadow-2xl p-10 border-4" style={{
          background: 'linear-gradient(135deg, #FAF6F1 0%, #F5E6D3 100%)',
          borderColor: '#5C4033',
          boxShadow: '0 0 30px rgba(92, 64, 51, 0.3), inset 0 0 10px rgba(212, 175, 55, 0.1)'
        }}>
          {/* Bordes decorativos esquinas */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: '#5C4033' }}></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2" style={{ borderColor: '#5C4033' }}></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2" style={{ borderColor: '#5C4033' }}></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: '#5C4033' }}></div>

          {activeTab === 'libros' && <LibrosSection />}
          {activeTab === 'prestamos' && <PrestamosSection />}
          {activeTab === 'devoluciones' && <DevolucionesSection />}
        </div>
      </div>
    </div>
  );
}
