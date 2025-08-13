import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  pulseAnimation?: boolean;
  showTooltip?: boolean;
  tooltipText?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  phoneNumber = '56912345678', // Número de ejemplo, reemplazar con el número real
  message = 'Hola, tengo una consulta sobre una licencia',
  pulseAnimation = true,
  showTooltip = true,
  tooltipText = '¿Cómo te puedo ayudar?',
  position = 'bottom-right'
}) => {
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Mostrar el tooltip después de 3 segundos si no ha sido descartado
  useEffect(() => {
    if (showTooltip && !isDismissed) {
      const timer = setTimeout(() => {
        setIsTooltipVisible(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [showTooltip, isDismissed]);

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Registrar evento de analítica si está disponible
    if (window.gtag) {
      window.gtag('event', 'whatsapp_contact', {
        'event_category': 'engagement',
        'event_label': 'WhatsApp Button Click'
      });
    }
  };

  const dismissTooltip = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsTooltipVisible(false);
    setIsDismissed(true);
    
    // Guardar en localStorage para no mostrar el tooltip por un tiempo
    localStorage.setItem('whatsapp_tooltip_dismissed', Date.now().toString());
  };

  // Determinar las clases de posición
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6'
  }[position];

  // Determinar la posición del tooltip
  const tooltipPositionClasses = {
    'bottom-right': 'bottom-full right-0 mb-3',
    'bottom-left': 'bottom-full left-0 mb-3',
    'top-right': 'top-full right-0 mt-3',
    'top-left': 'top-full left-0 mt-3'
  }[position];

  return (
    <div className={`fixed ${positionClasses} z-50`}>
      {/* Tooltip */}
      {isTooltipVisible && showTooltip && (
        <div className={`absolute ${tooltipPositionClasses} bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg w-64 animate-fade-in`}>
          <button 
            onClick={dismissTooltip}
            className="absolute top-1 right-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            aria-label="Cerrar tooltip"
          >
            <X size={16} />
          </button>
          <p className="text-sm text-gray-700 dark:text-gray-300">{tooltipText}</p>
        </div>
      )}
      
      {/* Botón de WhatsApp */}
      <button
        onClick={handleClick}
        className={`bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 ${
          pulseAnimation ? 'animate-pulse-slow' : ''
        }`}
        aria-label="Contactar por WhatsApp"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </button>
    </div>
  );
};

export default WhatsAppButton;