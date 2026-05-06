import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from './context/UserContext';
import LoginPage from './pages/LoginPage';
import HomeClientePage from './pages/HomeClientePage';
import NuevaSolicitudPage from './pages/NuevaSolicitudPage';
import PerfilPage from './pages/PerfilPage';
import DashboardTrabajadorPage from './pages/DashboardTrabajadorPage';
import ChatPagoPage from './pages/ChatPagoPage';

function App() {
  const { isLoggedIn, userRole } = useUser();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="max-w-md mx-auto min-h-screen bg-gray-50 shadow-2xl relative overflow-hidden w-full">
        <Router>
          <Routes>
        {/* Login - Accessible to everyone */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes - require login */}
        {isLoggedIn ? (
          <>
            {/* Cliente Routes */}
            {userRole === 'cliente' && (
              <>
                <Route path="/home" element={<HomeClientePage />} />
                <Route path="/nueva-solicitud" element={<NuevaSolicitudPage />} />
                <Route path="/perfil" element={<PerfilPage />} />
                <Route path="/chat/:id" element={<ChatPagoPage />} />
              </>
            )}

            {/* Trabajador Routes */}
            {userRole === 'trabajador' && (
              <>
                <Route path="/home" element={<DashboardTrabajadorPage />} />
                <Route path="/perfil" element={<PerfilPage />} />
                <Route path="/chat/:id" element={<ChatPagoPage />} />
              </>
            )}

            {/* Perfil accessible to both */}
            <Route path="/perfil" element={<PerfilPage />} />

            {/* Redirect to home */}
            <Route path="/" element={<Navigate to="/home" replace />} />
          </>
        ) : (
          <>
            {/* Not logged in - redirect to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </Router>
      </div>
    </div>
  );
}

export default App;
