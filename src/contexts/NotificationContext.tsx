import React, { createContext, useState, useContext, useEffect } from 'react';

interface StockNotification {
  productId: string;
  email: string;
  createdAt: number;
}

interface NotificationContextType {
  notifications: StockNotification[];
  subscribeToStock: (productId: string, email: string) => void;
  unsubscribeFromStock: (productId: string, email: string) => void;
  isSubscribed: (productId: string, email: string) => boolean;
  getNotificationsForProduct: (productId: string) => StockNotification[];
  getNotificationsForEmail: (email: string) => StockNotification[];
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Inicializar las notificaciones desde localStorage si existen
  const [notifications, setNotifications] = useState<StockNotification[]>(() => {
    const savedNotifications = localStorage.getItem('stockNotifications');
    return savedNotifications ? JSON.parse(savedNotifications) : [];
  });

  // Guardar las notificaciones en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('stockNotifications', JSON.stringify(notifications));
  }, [notifications]);

  // Suscribirse a notificaciones de stock
  const subscribeToStock = (productId: string, email: string) => {
    // Verificar si ya está suscrito
    if (isSubscribed(productId, email)) {
      return;
    }
    
    // Añadir la suscripción
    setNotifications(prev => [
      ...prev,
      {
        productId,
        email,
        createdAt: Date.now()
      }
    ]);
  };

  // Cancelar suscripción
  const unsubscribeFromStock = (productId: string, email: string) => {
    setNotifications(prev => 
      prev.filter(notification => 
        !(notification.productId === productId && notification.email === email)
      )
    );
  };

  // Verificar si está suscrito
  const isSubscribed = (productId: string, email: string) => {
    return notifications.some(
      notification => notification.productId === productId && notification.email === email
    );
  };

  // Obtener notificaciones para un producto
  const getNotificationsForProduct = (productId: string) => {
    return notifications.filter(notification => notification.productId === productId);
  };

  // Obtener notificaciones para un email
  const getNotificationsForEmail = (email: string) => {
    return notifications.filter(notification => notification.email === email);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      subscribeToStock,
      unsubscribeFromStock,
      isSubscribed,
      getNotificationsForProduct,
      getNotificationsForEmail
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

// Hook personalizado para usar las notificaciones
export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};