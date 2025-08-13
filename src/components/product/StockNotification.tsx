import React, { useState } from 'react';
import { Bell, BellOff, Check } from 'lucide-react';
import { useNotifications } from '../../contexts/NotificationContext';
import { useAuth } from '../../contexts/AuthContext';

interface StockNotificationProps {
  productId: string;
  productName: string;
}

const StockNotification: React.FC<StockNotificationProps> = ({ productId, productName }) => {
  const [email, setEmail] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { subscribeToStock, unsubscribeFromStock, isSubscribed } = useNotifications();
  const { user } = useAuth();
  
  // Si el usuario está autenticado, usar su email
  const userEmail = user?.email || '';
  const isUserSubscribed = userEmail ? isSubscribed(productId, userEmail) : false;

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Si el usuario está autenticado, usar su email
    const emailToUse = userEmail || email;
    
    if (emailToUse) {
      subscribeToStock(productId, emailToUse);
      setIsSuccess(true);
      setShowForm(false);
      
      // Resetear el estado después de 3 segundos
      setTimeout(() => {
        setIsSuccess(false);
        setIsSubmitting(false);
      }, 3000);
    }
  };

  const handleUnsubscribe = () => {
    if (userEmail) {
      unsubscribeFromStock(productId, userEmail);
    }
  };

  if (isUserSubscribed) {
    return (
      <div className="flex items-center mt-4">
        <button
          onClick={handleUnsubscribe}
          className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400"
        >
          <BellOff size={16} className="mr-1" />
          Cancelar notificación
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4">
      {isSuccess ? (
        <div className="flex items-center text-green-600 dark:text-green-400">
          <Check size={16} className="mr-1" />
          <span className="text-sm">Te avisaremos cuando esté disponible</span>
        </div>
      ) : showForm ? (
        <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
          {!userEmail && (
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu email"
              required
              className="px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
            />
          )}
          <div className="flex space-x-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {isSubmitting ? 'Enviando...' : 'Notificarme'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
        >
          <Bell size={16} className="mr-1" />
          Notificarme cuando esté disponible
        </button>
      )}
    </div>
  );
};

export default StockNotification;