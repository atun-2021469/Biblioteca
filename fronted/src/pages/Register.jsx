import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasenia, setContrasenia] = useState('');
  const [success, setSuccess] = useState(false);
  
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isRegistered = await register(nombre, correo, contrasenia);
    if (isRegistered) {
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center" style={{
      backgroundImage: `linear-gradient(135deg, rgba(170, 120, 80, 0.8) 0%, rgba(140, 100, 60, 0.85) 50%, rgba(100, 70, 40, 0.8) 100%), url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Cdefs%3E%3ClinearGradient id='woodGradient' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23D4A574;stop-opacity:1' /%3E%3Cstop offset='50%25' style='stop-color:%23C19A6B;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23B8860B;stop-opacity:1' /%3E%3C/linearGradient%3E%3ClinearGradient id='bookPages' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' style='stop-color:%23E8D7C3;stop-opacity:1' /%3E%3Cstop offset='50%25' style='stop-color:%23F5E6D3;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23E8D7C3;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cg%3E%3Crect x='50' y='50' width='280' height='200' fill='url(%23bookPages)' stroke='%235C4033' stroke-width='3' opacity='0.7'/%3E%3Ctext x='190' y='150' font-family='serif' font-size='10' fill='%235C4033' text-anchor='middle' opacity='0.6'%3ELibros%3C/text%3E%3Crect x='120' y='100' width='280' height='200' fill='url(%23woodGradient)' stroke='%235C4033' stroke-width='2' opacity='0.6'/%3E%3Crect x='400' y='80' width='260' height='220' fill='url(%23bookPages)' stroke='%235C4033' stroke-width='3' opacity='0.75'/%3E%3Ctext x='530' y='190' font-family='serif' font-size='10' fill='%235C4033' text-anchor='middle' opacity='0.5'%3EBiblioteca%3C/text%3E%3Crect x='320' y='280' width='240' height='200' fill='url(%23woodGradient)' stroke='%235C4033' stroke-width='2' opacity='0.65'/%3E%3C/g%3E%3C/svg%3E")`,
      backgroundSize: 'cover, cover',
      backgroundPosition: 'center, center',
      backgroundAttachment: 'fixed'
    }}>
      {/* Contenedor del formulario */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4">
        <div className="backdrop-blur-md bg-white/15 border-2 border-white/40 p-10 rounded-2xl shadow-2xl" style={{
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.08)'
        }}>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2" style={{ textShadow: '3px 3px 6px rgba(0,0,0,0.7)' }}>Crear Cuenta</h2>
            <p className="text-yellow-100 text-sm font-semibold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.6)' }}>Gestor de Biblioteca</p>
          </div>
          
          {error && (
            <div className="bg-red-600/40 border-2 border-red-400/60 text-red-100 p-4 rounded-lg mb-6 text-sm backdrop-blur-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-600/40 border-2 border-green-400/60 text-green-100 p-4 rounded-lg mb-6 text-sm backdrop-blur-sm">
              Usuario registrado con éxito. Redirigiendo...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white text-sm font-bold mb-3 uppercase tracking-wide" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Nombre Completo</label>
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/20 border-2 border-white/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent transition-all backdrop-blur-sm text-white placeholder-white/60 font-medium"
                placeholder="Ej. Juan García"
              />
            </div>

            <div>
              <label className="block text-white text-sm font-bold mb-3 uppercase tracking-wide" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Email</label>
              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/20 border-2 border-white/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent transition-all backdrop-blur-sm text-white placeholder-white/60 font-medium"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label className="block text-white text-sm font-bold mb-3 uppercase tracking-wide" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>Contraseña</label>
              <input
                type="password"
                value={contrasenia}
                onChange={(e) => setContrasenia(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/20 border-2 border-white/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent transition-all backdrop-blur-sm text-white placeholder-white/60 font-medium"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || success}
              className="w-full py-3 px-4 text-gray-900 font-bold rounded-lg shadow-lg focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 uppercase tracking-wider text-sm"
              style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
              }}
            >
              {isLoading ? 'Procesando...' : 'Registrar'}
            </button>
          </form>

          <p className="mt-6 text-center text-white/90 text-sm">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="text-yellow-200 hover:text-yellow-100 font-bold transition-colors">
              Inicia Sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}