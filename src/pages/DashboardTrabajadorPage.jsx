import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Navigation from '../components/Navigation';

const mockSolicitudes = [
  {
    id: 1,
    clientName: 'María López',
    distance: 2.4,
    title: 'Fuga de agua en cocina',
    description: 'El tubo debajo del fregadero se rompió y está inundando el piso. Necesito a alguien de inmediato para reparar o cambiar la tubería.',
    specialty: 'Plomería',
    timeAgo: 'Hace 5 min',
    urgent: true,
    clientImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrox9NgQACmn7w3nkjW3e_0zALWCPvu1Cluwexaig6XqncafgsOGLi-JetpEld4ylKYHnB7pBNhqAqlkOPj3wRtN1RHXzPLzUnOrHKAWNfcnRnXCq6-LPHgIIIcdA8KtsqNVBaaZvqtNplZDkjkPoI6FKc8UQuPuHrKmTQQbna5ExDzithP0bFf4NM6oVWN4Wf2UfA_Axp0K82yM_9KxJ-os3VQEMQantIVtAM4IAI3T5MlSg7z4hgAAnSE5T1UGzTropk6r0HYPRH',
  },
  {
    id: 2,
    clientName: 'Juan Carlos R.',
    distance: 4.1,
    title: 'Instalación de Lámparas',
    description: 'Necesito instalar 4 ventiladores de techo con lámpara integrada en diferentes cuartos. Ya tengo los equipos nuevos en caja.',
    specialty: 'Electricidad',
    timeAgo: 'Hace 20 min',
    urgent: false,
    clientInitials: 'JC',
  },
  {
    id: 3,
    clientName: 'Laura Martínez',
    distance: 3.8,
    title: 'Limpieza profunda',
    description: 'Necesito una limpieza profunda de toda la casa. Incluye pisos, ventanas y cocina.',
    specialty: 'Limpieza',
    timeAgo: 'Hace 35 min',
    urgent: false,
    clientInitials: 'LM',
  },
];

export default function DashboardTrabajadorPage() {
  const navigate = useNavigate();
  const { userRole } = useUser();

  if (userRole !== 'trabajador') {
    return (
      <div className="screen-container flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-primary mb-4">block</span>
          <h1 className="text-2xl font-bold text-on-surface mb-2">Acceso denegado</h1>
          <p className="text-on-surface-variant mb-4">Necesitas cambiar a modo trabajador primero</p>
          <button
            onClick={() => navigate('/perfil')}
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold"
          >
            Ir a Perfil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-container">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-6">
        <h1 className="text-2xl font-bold">Solicitudes Disponibles</h1>
        <p className="text-blue-100 text-sm mt-1">Modo Trabajador Activo</p>
      </div>

      {/* Main Content */}
      <div className="flex-grow px-4 py-6 space-y-4">
        {/* Status Badge */}
        <div className="card bg-green-50 border-green-200">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Trabajador en línea</p>
              <p className="text-xs text-gray-500">Ciudad de México, Centro</p>
            </div>
          </div>
        </div>

        {/* Available Requests */}
        <h2 className="font-bold text-gray-800 mt-6 flex items-center justify-between">
          <span>Solicitudes Nuevas</span>
          <span className="text-xs bg-blue-100 text-blue-900 px-3 py-1 rounded-full font-semibold">
            {mockSolicitudes.length}
          </span>
        </h2>

        {mockSolicitudes.map((solicitud) => (
          <button
            key={solicitud.id}
            onClick={() => navigate(`/chat/${solicitud.id}`)}
            className="card text-left hover:scale-105 transform transition-transform"
          >
            {/* Urgent Badge */}
            {solicitud.urgent && (
              <div className="flex items-center gap-1 mb-3">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                <span className="text-xs font-bold text-red-600">URGENTE</span>
              </div>
            )}

            {/* Client Info */}
            <div className="flex items-start gap-3 mb-3">
              {solicitud.clientImage ? (
                <img
                  src={solicitud.clientImage}
                  alt={solicitud.clientName}
                  className="w-10 h-10 rounded-full object-cover border border-gray-200"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-900 font-bold text-xs">
                  {solicitud.clientInitials}
                </div>
              )}
              <div className="flex-grow">
                <p className="font-semibold text-gray-800 text-sm">{solicitud.clientName}</p>
                <p className="text-xs text-gray-500">a {solicitud.distance} km</p>
              </div>
            </div>

            {/* Job Title */}
            <h3 className="font-bold text-gray-800 mb-1 text-sm">{solicitud.title}</h3>
            <p className="text-xs text-gray-500 line-clamp-2 mb-3">{solicitud.description}</p>

            {/* Tags */}
            <div className="flex gap-2 text-xs">
              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full font-semibold">
                {solicitud.specialty}
              </span>
              <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full font-semibold">
                {solicitud.timeAgo}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom Navigation */}
      <Navigation currentPage="home" />
    </div>
  );
}
