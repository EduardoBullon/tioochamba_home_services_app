import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navigation({ currentPage }) {
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', label: 'Inicio', icon: 'home' },
    { id: 'solicitud', label: 'Solicitudes', icon: 'assignment' },
    { id: 'perfil', label: 'Perfil', icon: 'person' },
  ];

  const handleNavClick = (id) => {
    if (id === 'home') navigate('/home');
    if (id === 'solicitud') navigate('/nueva-solicitud');
    if (id === 'perfil') navigate('/perfil');
  };

  return (
    <nav className="absolute bottom-0 w-full bg-white border-t border-gray-200 flex justify-around items-center py-3 z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => handleNavClick(item.id)}
          className={`flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all ${
            currentPage === item.id
              ? 'text-blue-900'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <span className="material-symbols-outlined text-2xl">
            {item.icon}
          </span>
          <span className="text-xs font-semibold">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

