import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const mockMessages = [
  {
    id: 1,
    sender: 'worker',
    text: 'Buen día, ya me encuentro en su domicilio. Estoy revisando la fuga en el patio trasero.',
    time: '10:45 AM',
  },
  {
    id: 2,
    sender: 'user',
    text: 'Perfecto Carlos, muchas gracias. Me avisa cuando termine el diagnóstico.',
    time: '10:47 AM',
    read: true,
  },
  {
    id: 3,
    sender: 'worker',
    text: 'Listo patrón. La tubería ya quedó sellada y probamos la presión. Todo está funcionando correctamente. Puede pasar a revisar cuando guste.',
    time: '12:15 PM',
  },
  {
    id: 4,
    sender: 'user',
    text: 'Excelente, ya lo revisé y se ve muy bien el trabajo. Procedo a liberar el pago en la aplicación.',
    time: '12:20 PM',
    read: true,
  },
];

export default function ChatPagoPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { userRole } = useUser();
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const handleSendMessage = () => {
    if (!messageText.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: messageText,
      time: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };

    setMessages([...messages, newMessage]);
    setMessageText('');
  };

  const handleConfirmPayment = () => {
    if (window.confirm('¿Confirmas el trabajo y deseas liberar el pago?')) {
      setPaymentConfirmed(true);
      setTimeout(() => {
        alert('¡Pago exitoso! La transferencia se procesó correctamente.');
        navigate('/home');
      }, 1000);
    }
  };

  return (
    <div className="screen-container">
      {/* Header */}
      <div className="bg-blue-900 text-white px-6 py-4 flex items-center gap-4 justify-between">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full hover:bg-blue-800 flex items-center justify-center transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex-grow">
          <h2 className="font-bold">Carlos Mendoza</h2>
          <p className="text-xs text-blue-100">Plomero Certificado</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-blue-800 flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined">more_vert</span>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-grow overflow-y-auto px-4 py-4 space-y-4 pb-64">
        {/* Job Context Card */}
        <div className="card">
          <div className="space-y-2">
            <h3 className="font-bold text-gray-800 text-sm">Reparación de Tubería</h3>
            <p className="text-xs text-gray-500">Folio: #TC-8942</p>
            <div className="h-px bg-gray-200 my-2"></div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600">Monto:</span>
              <span className="font-bold text-gray-800">$850 MXN</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                message.sender === 'user'
                  ? 'bg-blue-900 text-white rounded-tr-none'
                  : 'bg-gray-100 text-gray-800 rounded-tl-none'
              }`}
            >
              <p>{message.text}</p>
              <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input & Payment Button */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 space-y-3 p-4">
        {/* Message Input */}
        <div className="flex gap-2">
          <input
            className="input-field flex-grow text-sm py-2"
            placeholder="Escribe un mensaje..."
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button
            onClick={handleSendMessage}
            className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center hover:bg-blue-800 transition-colors disabled:opacity-50"
            disabled={!messageText.trim()}
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </div>

        {/* Payment Button */}
        <button
          onClick={handleConfirmPayment}
          disabled={paymentConfirmed}
          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all text-sm ${
            paymentConfirmed
              ? 'bg-green-500 text-white'
              : 'bg-blue-900 text-white hover:bg-blue-800'
          }`}
        >
          {paymentConfirmed ? (
            <>
              <span className="material-symbols-outlined">check_circle</span>
              ¡Pago exitoso!
            </>
          ) : (
            <>
              <span className="material-symbols-outlined">lock_open</span>
              Liberar Pago ($850)
            </>
          )}
        </button>

        <p className="text-xs text-gray-500 text-center">
          El pago se transferirá de forma segura al trabajador
        </p>
      </div>
    </div>
  );
}
