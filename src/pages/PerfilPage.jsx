import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Navigation from '../components/Navigation';

export default function PerfilPage() {
  const navigate = useNavigate();
  const { user, logout, switchRole, userRole } = useUser();
  const [especialidad, setEspecialidad] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSwitchToWorker = () => {
    if (!especialidad) {
      alert('Por favor selecciona una especialidad');
      return;
    }
    switchRole('trabajador');
    setSuccessMessage('¡Ahora eres un trabajador! Puedes ver nuevas solicitudes desde tu dashboard.');
    setTimeout(() => navigate('/home'), 1500);
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="screen-container">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-8 rounded-b-3xl">
        <h1 className="text-2xl font-bold">Perfil - Modo {userRole === 'cliente' ? 'Cliente' : 'Trabajador'}</h1>
        <p className="text-blue-100 text-sm mt-2">Mi información personal</p>
      </div>

      {/* Main Content */}
      <div className="flex-grow px-4 py-6 space-y-6">
        
        {/* Success Message */}
        {successMessage && (
          <div className="p-4 bg-green-50 border border-green-300 text-green-700 rounded-lg text-sm font-semibold flex items-center gap-2">
            <span>✓</span> {successMessage}
          </div>
        )}

        {/* Profile Card */}
        {user && (
          <div className="card flex flex-col items-center text-center pb-8">
            <div className="w-24 h-24 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 -mt-12 mb-4 shadow-lg border-4 border-white">
              <span className="material-symbols-outlined text-white text-5xl">person</span>
            </div>
            <div className="w-full">
              <h2 className="font-bold text-lg text-gray-800">{user.nombre}</h2>
              <p className="text-sm text-gray-500 capitalize mt-1">
                {userRole === 'cliente' ? 'Cliente' : 'Trabajador Certificado'}
              </p>
            </div>
          </div>
        )}

        {/* User Info Boxes */}
        {user && (
          <>
            <div className="card space-y-3">
              <div>
                <p className="text-xs text-gray-500 font-semibold">Nombre completo</p>
                <p className="text-sm font-bold text-gray-800 mt-1">{user.nombre || 'Usuario Demo'}</p>
              </div>
              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500 font-semibold">Correo electrónico</p>
                <p className="text-sm font-bold text-gray-800 mt-1">{user.email}</p>
              </div>
              <div className="border-t border-gray-100 pt-3">
                <p className="text-xs text-gray-500 font-semibold">Celular</p>
                <p className="text-sm font-bold text-gray-800 mt-1">999999999</p>
              </div>
            </div>
          </>
        )}

        {/* Worker Mode Section */}
        {userRole === 'cliente' && (
          <div className="card bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-300">
            <div className="flex items-start gap-3 mb-4">
              <span className="material-symbols-outlined text-orange-600 text-2xl">workspace_premium</span>
              <div>
                <h3 className="font-bold text-gray-800 text-sm">Quiero ofrecer mis servicios</h3>
                <p className="text-xs text-gray-600 mt-1">Cambia a modo técnico y comienza a ganar</p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-orange-200">
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">
                  ¿Cuál es tu especialidad?
                </label>
                <select
                  className="w-full p-3 bg-white border-2 border-orange-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all text-sm font-semibold"
                  value={especialidad}
                  onChange={(e) => setEspecialidad(e.target.value)}
                >
                  <option value="">Selecciona tu oficio...</option>
                  <option value="plomeria">Plomería</option>
                  <option value="electricidad">Electricidad</option>
                  <option value="limpieza">Limpieza</option>
                  <option value="jardineria">Jardinería</option>
                  <option value="carpinteria">Carpintería</option>
                </select>
              </div>

              <button
                onClick={handleSwitchToWorker}
                disabled={!especialidad}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined">construction</span>
                Quiero ofrecer mis servicios (Ser Técnico)
              </button>
            </div>
          </div>
        )}

        {/* Worker Info */}
        {userRole === 'trabajador' && (
          <div className="card bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300">
            <div className="flex items-center gap-3 mb-3">
              <span className="material-symbols-outlined text-green-600 text-2xl">check_circle</span>
              <h3 className="font-bold text-green-800">Estás en Modo Técnico</h3>
            </div>
            <p className="text-sm text-green-700 mb-3">Recibirás solicitudes de clientes en tu área</p>
            <button
              onClick={() => switchRole('cliente')}
              className="w-full bg-blue-900 hover:bg-blue-800 text-white py-2 rounded-lg font-bold text-sm transition-colors"
            >
              Volver a Modo Cliente
            </button>
          </div>
        )}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          Cerrar Sesión
        </button>

      </div>

      {/* Bottom Navigation */}
      <Navigation currentPage="perfil" />
    </div>
  );
}
