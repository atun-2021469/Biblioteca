import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Login from './pages/Login';
import Register from './pages/Register';
// Importamos ambos Dashboards
import Dashboard from './components/Dashboard';
import DashboardAdmin from './components/DashboardAdmin';

export default function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} /> : <Register />} 
        />

        {/* Ruta de Usuario (Solo accesible si no es admin) */}
        <Route 
          path="/dashboard" 
          element={(isAuthenticated && user?.role !== 'admin') ? <Dashboard /> : <Navigate to={isAuthenticated ? '/admin' : '/login'} />} 
        />

        {/* Ruta de Administrador (Solo accesible si es admin) */}
        <Route 
          path="/admin" 
          element={(isAuthenticated && user?.role === 'admin') ? <DashboardAdmin /> : <Navigate to={isAuthenticated ? '/dashboard' : '/login'} />} 
        />

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to={isAuthenticated ? (user?.role === 'admin' ? '/admin' : '/dashboard') : '/login'} />} />
      </Routes>
    </BrowserRouter>
  );
}