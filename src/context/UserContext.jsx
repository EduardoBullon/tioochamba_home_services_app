import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('cliente'); // 'cliente' or 'trabajador'
  const [solicitudes, setSolicitudes] = useState([]);
  const [chats, setChats] = useState([]);

  const login = (email, password) => {
    // Mock login - en producción conectar con backend
    if (email && password) {
      setUser({
        id: 1,
        email,
        nombre: email.split('@')[0],
        avatar: 'https://via.placeholder.com/80',
        role: 'cliente',
      });
      setIsLoggedIn(true);
      setUserRole('cliente');
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setUserRole('cliente');
  };

  const switchRole = (newRole) => {
    setUserRole(newRole);
    if (user) {
      setUser({ ...user, role: newRole });
    }
  };

  const createSolicitud = (solicitud) => {
    const newSolicitud = {
      id: solicitudes.length + 1,
      ...solicitud,
      createdAt: new Date(),
      status: 'pendiente',
    };
    setSolicitudes([...solicitudes, newSolicitud]);
    return newSolicitud;
  };

  const addChat = (chat) => {
    setChats([...chats, chat]);
  };

  const value = {
    user,
    setUser,
    isLoggedIn,
    setIsLoggedIn,
    userRole,
    switchRole,
    login,
    logout,
    solicitudes,
    createSolicitud,
    chats,
    addChat,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
