import React, { useEffect, useRef } from 'react';

const AnnouncementBanner: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Mensajes para el marquee
  const messages = [
    "⭐ Licencias 100% originales y verificadas",
    "⭐ Soporte técnico incluido en todas tus compras", 
    "⭐ Entrega inmediata de tu licencia original tras la compra",
    "⭐ Más de 5.000 clientes satisfechos"
  ];

  useEffect(() => {
    const marqueeElement = marqueeRef.current;
    if (!marqueeElement) return;

    let animationId: number;
    let position = 0;
    const speed = 0.025; // Velocidad del movimiento

    const animate = () => {
      position -= speed;
      
      // Resetear posición cuando llegue a -50% (porque el contenido está duplicado)
      if (position <= -50) {
        position = 0;
      }
      
      marqueeElement.style.transform = `translateX(${position}%)`;
      animationId = requestAnimationFrame(animate);
    };

    // Iniciar animación
    animate();

    // Pausar en hover
    const handleMouseEnter = () => {
      cancelAnimationFrame(animationId);
    };

    const handleMouseLeave = () => {
      animate();
    };

    marqueeElement.addEventListener('mouseenter', handleMouseEnter);
    marqueeElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      marqueeElement.removeEventListener('mouseenter', handleMouseEnter);
      marqueeElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-blue-600 via-blue-800 to-blue-600 relative">
      <div className="py-2">
        <div 
          ref={marqueeRef}
          className="flex whitespace-nowrap text-white text-sm font-bold"
          style={{ width: 'max-content' }}
        >
          {/* Primera copia de los mensajes */}
          <div className="flex items-center" style={{ flexShrink: 0 }}>
            {messages.map((message, index) => (
              <span 
                key={index}
                className="inline-flex items-center px-5"
                style={{ flexShrink: 0 }}
              >
                <strong>{message}</strong>
              </span>
            ))}
          </div>
          
          {/* Segunda copia para efecto continuo */}
          <div className="flex items-center" style={{ flexShrink: 0 }}>
            {messages.map((message, index) => (
              <span 
                key={`dup-${index}`}
                className="inline-flex items-center px-5"
                style={{ flexShrink: 0 }}
              >
                <strong>{message}</strong>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBanner;