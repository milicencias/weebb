import React, { useState, useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
  type: ToastType;
  message: string;
  duration?: number;
  onClose: () => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

const Toast: React.FC<ToastProps> = ({
  type,
  message,
  duration = 3000,
  onClose,
  position = 'top-right'
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(100);
  const [intervalId, setIntervalId] = useState<NodeJS.Timeout | null>(null);

  // Configuración según el tipo de toast
  const config = {
    success: {
      icon: <CheckCircle size={20} />,
      bgColor: 'bg-green-100 dark:bg-green-900/30',
      textColor: 'text-green-800 dark:text-green-200',
      borderColor: 'border-green-500',
      iconColor: 'text-green-500'
    },
    error: {
      icon: <AlertCircle size={20} />,
      bgColor: 'bg-red-100 dark:bg-red-900/30',
      textColor: 'text-red-800 dark:text-red-200',
      borderColor: 'border-red-500',
      iconColor: 'text-red-500'
    },
    info: {
      icon: <Info size={20} />,
      bgColor: 'bg-blue-100 dark:bg-blue-900/30',
      textColor: 'text-blue-800 dark:text-blue-200',
      borderColor: 'border-blue-500',
      iconColor: 'text-blue-500'
    },
    warning: {
      icon: <AlertTriangle size={20} />,
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
      textColor: 'text-yellow-800 dark:text-yellow-200',
      borderColor: 'border-yellow-500',
      iconColor: 'text-yellow-500'
    }
  };

  // Posición del toast
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4'
  }[position];

  // Efecto para manejar la duración y el cierre automático
  useEffect(() => {
    // Iniciar la barra de progreso
    const totalSteps = 100;
    const stepDuration = duration / totalSteps;
    
    const id = setInterval(() => {
      setProgress(prev => {
        if (prev <= 0) {
          clearInterval(id);
          setIsVisible(false);
          return 0;
        }
        return prev - 1;
      });
    }, stepDuration);
    
    setIntervalId(id);

    // Limpiar el intervalo cuando el componente se desmonte
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [duration]);

  // Efecto para manejar la animación de salida
  useEffect(() => {
    if (!isVisible) {
      const timeout = setTimeout(() => {
        onClose();
      }, 300); // Tiempo para la animación de salida
      
      return () => clearTimeout(timeout);
    }
  }, [isVisible, onClose]);

  // Manejar el cierre manual
  const handleClose = () => {
    if (intervalId) clearInterval(intervalId);
    setIsVisible(false);
  };

  // Pausar la barra de progreso al pasar el mouse
  const handleMouseEnter = () => {
    if (intervalId) clearInterval(intervalId);
  };

  // Reanudar la barra de progreso al quitar el mouse
  const handleMouseLeave = () => {
    if (progress > 0) {
      const remainingDuration = (progress / 100) * duration;
      const stepDuration = remainingDuration / progress;
      
      const id = setInterval(() => {
        setProgress(prev => {
          if (prev <= 0) {
            clearInterval(id);
            setIsVisible(false);
            return 0;
          }
          return prev - 1;
        });
      }, stepDuration);
      
      setIntervalId(id);
    }
  };

  return (
    <div 
      className={`fixed ${positionClasses} z-50 transform transition-all duration-300 ease-in-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : position.startsWith('top') 
            ? '-translate-y-4 opacity-0' 
            : 'translate-y-4 opacity-0'
      }`}
      role="alert"
      aria-live="assertive"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className={`max-w-sm w-full shadow-floating rounded-lg overflow-hidden ${config[type].bgColor} border-l-4 ${config[type].borderColor}`}>
        <div className="p-4">
          <div className="flex items-start">
            <div className={`flex-shrink-0 ${config[type].iconColor}`}>
              {config[type].icon}
            </div>
            <div className={`ml-3 flex-1 ${config[type].textColor}`}>
              <p className="text-sm font-medium">{message}</p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                type="button"
                className={`inline-flex ${config[type].textColor} hover:opacity-75 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${type === 'info' ? 'blue' : type === 'success' ? 'green' : type === 'warning' ? 'yellow' : 'red'}-500`}
                onClick={handleClose}
              >
                <span className="sr-only">Cerrar</span>
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
        
        {/* Barra de progreso */}
        <div className="h-1 bg-gray-200 dark:bg-gray-700">
          <div 
            className={`h-full ${
              type === 'success' ? 'bg-green-500' : 
              type === 'error' ? 'bg-red-500' : 
              type === 'info' ? 'bg-blue-500' : 
              'bg-yellow-500'
            } transition-all duration-100 ease-linear`}
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Toast;