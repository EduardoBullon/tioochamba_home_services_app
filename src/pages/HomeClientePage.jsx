import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Navigation from '../components/Navigation';

export default function HomeClientePage() {
  const navigate = useNavigate();
  const { user, logout } = useUser();

  const services = [
    { id: 1, name: 'Gasfitería', icon: 'plumbing', color: 'bg-blue-100', iconColor: 'text-blue-500' },
    { id: 2, name: 'Electricidad', icon: 'bolt', color: 'bg-yellow-100', iconColor: 'text-yellow-500' },
    { id: 3, name: 'Carpintería', icon: 'construction', color: 'bg-orange-100', iconColor: 'text-orange-500' },
  ];

  const misEncargos = [
    {
      id: 1,
      title: 'Reparación de fuga de agua',
      worker: 'Juan Pérez',
      price: 'S/ 150',
      status: 'En proceso',
      statusColor: 'bg-blue-100 text-blue-700',
    },
    {
      id: 2,
      title: 'Instalación de focos LED',
      worker: 'Carlos López',
      price: 'S/ 80',
      status: 'Completado',
      statusColor: 'bg-green-100 text-green-700',
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="screen-container">
      {/* Header Redondeado */}
      <div className="bg-blue-900 text-white px-6 py-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">¡Hola, Usuario!</h1>
            <p className="text-blue-100 text-sm mt-1">¿En qué podemos ayudarte hoy?</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-10 h-10 rounded-full bg-blue-800 hover:bg-blue-700 flex items-center justify-center transition-colors flex-shrink-0"
          >
            <span className="material-symbols-outlined text-white text-5">logout</span>
          </button>
        </div>

        {/* Botón Solicitar Ayuda Grande */}
        <button
          onClick={() => navigate('/nueva-solicitud')}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-colors shadow-lg"
        >
          <span className="material-symbols-outlined">add</span>
          Solicitar Ayuda
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow px-4 py-6 space-y-6">
        
        {/* Categorías de Servicios */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Servicios Disponibles</h2>
          <div className="grid grid-cols-3 gap-3">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => navigate('/nueva-solicitud')}
                className="card p-4 flex flex-col items-center justify-center hover:shadow-lg transition-all"
              >
                <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mb-3`}>
                  <span className={`material-symbols-outlined text-2xl ${service.iconColor}`}>
                    {service.icon}
                  </span>
                </div>
                <p className="text-xs font-semibold text-gray-800 text-center">{service.name}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Mis Encargos */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Mis Encargos</h2>
          <div className="space-y-3">
            {misEncargos.map((encargo) => (
              <div
                key={encargo.id}
                className="card flex items-center justify-between p-5 hover:shadow-lg transition-all"
              >
                <div className="flex-grow">
                  <h3 className="font-bold text-gray-800 text-sm">{encargo.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">Trabajador: {encargo.worker}</p>
                  <p className="text-orange-500 font-bold text-xs mt-1">Precio: {encargo.price}</p>
                </div>
                <div className={`${encargo.statusColor} px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-3`}>
                  {encargo.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sección de Mapa y Servicios Cercanos */}
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Servicios Cercanos</h2>
          <div className="card p-5 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            {/* Simulación de Mapa */}
            <div className="w-full h-40 rounded-2xl bg-gray-200 flex items-center justify-center mb-4 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-blue-300 to-blue-100 opacity-70"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center z-10">
                  <span className="material-symbols-outlined text-5xl text-orange-500 block mb-2">location_on</span>
                  <p className="text-sm font-semibold text-gray-700">Tu ubicación: Av. Corrientes, CABA</p>
                </div>
              </div>
              
              {/* Puntos de servicios en el mapa */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-red-500 absolute animate-pulse" style={{top: '40%', left: '45%'}}></div>
                <div className="w-2 h-2 rounded-full bg-orange-500 absolute" style={{top: '30%', left: '60%'}}></div>
                <div className="w-2 h-2 rounded-full bg-orange-500 absolute" style={{top: '60%', left: '35%'}}></div>
              </div>
            </div>

            {/* Info de Servicios Cercanos */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Gasfiteros Cercanos</p>
                  <p className="text-xs text-gray-600">5 disponibles en tu zona</p>
                </div>
                <span className="material-symbols-outlined text-orange-500">arrow_forward</span>
              </div>
              <div className="flex items-center justify-between border-t border-blue-200 pt-3">
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Electricistas Disponibles</p>
                  <p className="text-xs text-gray-600">3 disponibles en tu zona</p>
                </div>
                <span className="material-symbols-outlined text-orange-500">arrow_forward</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Navigation */}
      <Navigation currentPage="home" />
    </div>
  );
}
