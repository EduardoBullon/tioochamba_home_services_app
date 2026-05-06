import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import Navigation from '../components/Navigation';

export default function NuevaSolicitudPage() {
  const navigate = useNavigate();
  const { createSolicitud } = useUser();
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('Av. Corrientes 1234, Piso 5');
  const [neighborhood, setNeighborhood] = useState('San Nicolás, CABA');
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState('');

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files);
    const newPhotos = [];
    
    // Create preview URLs for images
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          newPhotos.push({
            file: file,
            preview: event.target.result,
            name: file.name,
          });
          
          if (newPhotos.length === files.filter(f => f.type.startsWith('image/')).length) {
            if (photos.length + newPhotos.length > 3) {
              setError('Máximo 3 fotos permitidas');
              return;
            }
            setPhotos([...photos, ...newPhotos.slice(0, 3 - photos.length)]);
            setError('');
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removePhoto = (index) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Por favor describe el problema que necesitas resolver');
      return;
    }

    if (description.trim().length < 20) {
      setError('La descripción debe tener al menos 20 caracteres');
      return;
    }

    // Create solicitud
    const solicitud = createSolicitud({
      description,
      address,
      neighborhood,
      photos: photos.length,
      type: 'general',
    });

    // Navigate to home or results page
    navigate('/home');
  };

  const handleBack = () => {
    navigate('/home');
  };

  return (
    <div className="screen-container">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-6 flex items-center gap-4">
        <button
          onClick={handleBack}
          className="w-10 h-10 rounded-full hover:bg-blue-800 flex items-center justify-center transition-colors flex-shrink-0"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-xl font-bold">Nueva Solicitud</h1>
      </div>

      {/* Main Content */}
      <div className="flex-grow px-4 py-6 space-y-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-300 text-red-700 rounded-lg text-sm font-semibold">
              ⚠️ {error}
            </div>
          )}

          {/* Description */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Describe el problema
            </label>
            <textarea
              className="input-field resize-none"
              rows="5"
              placeholder="Ej: La tubería gatea y necesito reparación..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength="500"
            />
            <p className={`text-xs mt-2 ${description.length >= 20 ? 'text-green-600' : 'text-gray-500'}`}>
              {description.length}/500 caracteres {description.length >= 20 ? '✓' : '(mínimo 20)'}
            </p>
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-3">
              Fotos {photos.length > 0 && <span className="text-orange-500">({photos.length}/3)</span>}
            </label>
            
            {/* Upload Area */}
            <label className="w-full block bg-white border-2 border-dashed border-blue-300 rounded-xl p-6 text-center cursor-pointer hover:bg-blue-50 hover:border-blue-400 transition-all">
              <div className="flex flex-col items-center justify-center">
                <span className="material-symbols-outlined text-6xl text-blue-600 mb-4">
                  add_a_photo
                </span>
                <span className="text-sm font-bold text-gray-800">Subir fotos</span>
                <span className="text-xs text-gray-500 mt-1">Máximo 3 imágenes</span>
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
                disabled={photos.length >= 3}
              />
            </label>

            {/* Photos Preview */}
            {photos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {photos.map((photo, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={photo.preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border-2 border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold shadow-lg"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-bold text-gray-800 mb-2">
              Ubicación
            </label>
            <div className="card">
              <div className="flex items-center justify-between">
                <div className="flex-grow">
                  <p className="font-semibold text-gray-800 text-sm">{address}</p>
                  <p className="text-xs text-gray-500 mt-1">{neighborhood}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddress('Nueva ubicación')}
                  className="text-blue-900 text-sm font-bold hover:text-blue-700 transition-colors ml-3 whitespace-nowrap"
                >
                  Editar
                </button>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={description.length < 20}
            className="w-full bg-blue-900 hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold transition-colors mt-6"
          >
            Enviar Solicitud
          </button>
        </form>
      </div>

      {/* Bottom Navigation */}
      <Navigation currentPage="solicitud" />
    </div>
  );
}
