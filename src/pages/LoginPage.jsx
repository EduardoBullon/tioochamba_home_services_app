import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Por favor completa todos los campos');
      return;
    }

    if (!email.includes('@')) {
      setError('Por favor ingresa un correo válido');
      return;
    }

    // Mock login
    const success = login(email, password);
    if (success) {
      navigate('/home');
    } else {
      setError('Correo o contraseña incorrectos');
    }
  };

  return (
    <div className="screen-container">
      {/* Header con Logo */}
      <div className="bg-blue-900 text-white px-6 py-8 text-center">
        <div className="flex justify-center mb-3">
          <span className="material-symbols-outlined text-5xl">home_repair_service</span>
        </div>
        <h1 className="text-2xl font-bold">TíoChamba</h1>
        <p className="text-blue-100 text-sm mt-1">Tu hogar en manos de confianza</p>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center px-4 py-8">
        <div className="w-full">
          {/* Form Card */}
          <div className="card">
            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Correo Electrónico
                </label>
                <input
                  className="input-field"
                  id="email"
                  placeholder="ejemplo@correo.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Contraseña
                </label>
                <input
                  className="input-field"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-primary mt-6">
                Iniciar Sesión
              </button>
            </form>
          </div>

          {/* Demo Info */}
          <p className="text-center text-xs text-gray-500 mt-4 px-4">
            Demo: Usa cualquier correo y contraseña para entrar
          </p>
        </div>
      </div>
    </div>
  );
}
