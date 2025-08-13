import React from 'react';

/**
 * Componente para permitir a los usuarios de lectores de pantalla saltar al contenido principal
 * Mejora la accesibilidad para usuarios que navegan con teclado
 */
const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:p-4 focus:bg-blue-600 focus:text-white focus:rounded-md focus:outline-none focus:shadow-lg"
    >
      Saltar al contenido principal
    </a>
  );
};

export default SkipToContent;