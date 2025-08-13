import React, { useState } from 'react';
import MarqueeAnnouncement from '../common/MarqueeAnnouncement';

const MarqueeExamples: React.FC = () => {
  // Ejemplo 1: Configuración predeterminada con mensajes promocionales
  const promoMessages = [
    "Licencias 100% originales y verificadas",
    "Soporte técnico incluido en todas tus compras",
    "Entrega inmediata de tu licencia original tras la compra",
    "Más de 50.000 clientes satisfechos con nuestras apps a precios increibles"
  ];

  // Ejemplo 2: Mensajes de ofertas especiales con colores personalizados
  const offerMessages = [
    "¡50% de descuento en Windows 11 Pro!",
    "Oferta especial: Office 365 + Windows 11 por solo $99",
    "Promoción por tiempo limitado en licencias Adobe",
    "Compra ahora y recibe un 10% adicional en tu próxima compra"
  ];

  // Ejemplo 3: Mensajes de noticias con tema oscuro
  const newsMessages = [
    "Nueva versión de Windows 11 disponible",
    "Microsoft lanza Office 2025 con IA integrada",
    "Actualización de seguridad importante para todos los productos",
    "Nuevas licencias de Adobe Creative Cloud ya disponibles"
  ];

  // Estado para controlar las opciones de animación
  const [animationType, setAnimationType] = useState<'scroll' | 'fade' | 'slide'>('scroll');
  const [showIcons, setShowIcons] = useState(false);
  const [speed, setSpeed] = useState(15);

  return (
    <div className="space-y-8 py-4">
      {/* Panel de control para probar diferentes configuraciones */}
      <div className="bg-gray-100 p-4 rounded-lg">
        <h2 className="text-lg font-bold mb-3">Configuración de Animación</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Animación</label>
            <select 
              className="w-full p-2 border border-gray-300 rounded-md"
              value={animationType}
              onChange={(e) => setAnimationType(e.target.value as any)}
            >
              <option value="scroll">Desplazamiento Horizontal</option>
              <option value="fade">Fundido</option>
              <option value="slide">Deslizamiento Vertical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Velocidad</label>
            <input 
              type="range" 
              min="5" 
              max="30" 
              value={speed} 
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-gray-500 text-center">{speed} segundos</div>
          </div>
          <div className="flex items-center">
            <input 
              type="checkbox" 
              id="showIcons" 
              checked={showIcons} 
              onChange={(e) => setShowIcons(e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="showIcons" className="text-sm font-medium text-gray-700">Mostrar Iconos</label>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Ejemplo 1: Marquesina Promocional Estándar</h2>
        <MarqueeAnnouncement 
          messages={promoMessages}
          speed={speed}
          pauseOnHover={true}
          animationType={animationType}
          showIcons={showIcons}
          highlightColor="text-yellow-300"
        />
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Ejemplo 2: Marquesina de Ofertas Especiales</h2>
        <MarqueeAnnouncement 
          messages={offerMessages}
          speed={speed}
          backgroundColor="from-green-600 via-green-700 to-green-600"
          pauseOnHover={true}
          animationType={animationType}
          showIcons={showIcons}
          highlightColor="text-white"
        />
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Ejemplo 3: Marquesina de Noticias (Tema Oscuro)</h2>
        <MarqueeAnnouncement 
          messages={newsMessages}
          speed={speed}
          backgroundColor="from-gray-800 via-gray-900 to-gray-800"
          pauseOnHover={false}
          animationType={animationType}
          showIcons={showIcons}
        />
      </div>

      <div>
        <h2 className="text-lg font-bold mb-2">Ejemplo 4: Alertas Importantes</h2>
        <MarqueeAnnouncement 
          messages={["¡Importante! Actualización de seguridad disponible", "Revisa tu correo para instrucciones de activación", "Servicio de soporte disponible 24/7"]}
          speed={speed}
          backgroundColor="from-red-600 via-red-700 to-red-600"
          pauseOnHover={true}
          animationType={animationType}
          showIcons={showIcons}
          transitionEffect={true}
        />
      </div>
    </div>
  );
};

export default MarqueeExamples;