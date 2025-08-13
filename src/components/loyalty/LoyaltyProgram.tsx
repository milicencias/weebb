import React, { useState } from 'react';
import { Award, Gift, ChevronDown, ChevronUp, Info, ShoppingBag, Star, Zap } from 'lucide-react';

interface LoyaltyProgramProps {
  userPoints?: number;
  userLevel?: string;
}

const LoyaltyProgram: React.FC<LoyaltyProgramProps> = ({ 
  userPoints = 0,
  userLevel = 'Bronce'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Definir los niveles del programa de fidelización
  const levels = [
    { name: 'Bronce', minPoints: 0, color: 'text-amber-700', bgColor: 'bg-amber-100', benefits: ['5% de descuento en tu próxima compra', 'Acceso a ofertas exclusivas'] },
    { name: 'Plata', minPoints: 100, color: 'text-gray-500', bgColor: 'bg-gray-100', benefits: ['10% de descuento en tu próxima compra', 'Soporte prioritario', 'Acceso a ofertas exclusivas'] },
    { name: 'Oro', minPoints: 300, color: 'text-yellow-600', bgColor: 'bg-yellow-100', benefits: ['15% de descuento en tu próxima compra', 'Soporte VIP', 'Acceso a ofertas exclusivas', 'Envío gratuito'] },
    { name: 'Platino', minPoints: 500, color: 'text-blue-600', bgColor: 'bg-blue-100', benefits: ['20% de descuento en tu próxima compra', 'Soporte VIP 24/7', 'Acceso a ofertas exclusivas', 'Envío gratuito', 'Acceso anticipado a nuevos productos'] }
  ];
  
  // Encontrar el nivel actual del usuario
  const currentLevel = levels.findIndex(level => level.name === userLevel);
  
  // Calcular el progreso hacia el siguiente nivel
  const nextLevel = currentLevel < levels.length - 1 ? levels[currentLevel + 1] : null;
  const pointsToNextLevel = nextLevel ? nextLevel.minPoints - userPoints : 0;
  const progressPercentage = nextLevel 
    ? ((userPoints - levels[currentLevel].minPoints) / (nextLevel.minPoints - levels[currentLevel].minPoints)) * 100 
    : 100;
  
  return (
    <div className="mt-6 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <button
        className="w-full flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="flex items-center">
          <Award size={20} className="mr-2 text-yellow-600 dark:text-yellow-400" />
          <h3 className="text-lg font-medium">Programa de Fidelización</h3>
        </div>
        {isOpen ? (
          <ChevronUp size={20} className="text-gray-600 dark:text-gray-400" />
        ) : (
          <ChevronDown size={20} className="text-gray-600 dark:text-gray-400" />
        )}
      </button>
      
      {isOpen && (
        <div className="p-4 bg-white dark:bg-gray-900">
          {/* Resumen de puntos y nivel */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="mb-4 md:mb-0">
              <div className="text-sm text-gray-500 dark:text-gray-400">Tus puntos</div>
              <div className="flex items-center">
                <Star size={20} className="text-yellow-500 mr-1" />
                <span className="text-2xl font-bold">{userPoints}</span>
              </div>
            </div>
            
            <div className="mb-4 md:mb-0">
              <div className="text-sm text-gray-500 dark:text-gray-400">Nivel actual</div>
              <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${levels[currentLevel].bgColor} ${levels[currentLevel].color}`}>
                <Award size={16} className="mr-1" />
                {levels[currentLevel].name}
              </div>
            </div>
            
            {nextLevel && (
              <div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Próximo nivel</div>
                <div className="flex items-center">
                  <span className="text-sm font-medium mr-2">
                    {pointsToNextLevel} puntos más para {nextLevel.name}
                  </span>
                  <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${nextLevel.bgColor} ${nextLevel.color}`}>
                    {nextLevel.name}
                  </div>
                </div>
                <div className="mt-2 h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-yellow-500"
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
          
          {/* Cómo funciona */}
          <div className="mb-6">
            <h4 className="text-lg font-medium mb-3 flex items-center">
              <Info size={18} className="mr-2 text-blue-600 dark:text-blue-400" />
              Cómo funciona
            </h4>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <ShoppingBag size={18} className="mr-2 text-green-600 dark:text-green-400 mt-0.5" />
                <span>Gana 1 punto por cada $1.000 en compras</span>
              </li>
              <li className="flex items-start">
                <Star size={18} className="mr-2 text-yellow-500 mt-0.5" />
                <span>Acumula puntos para subir de nivel y obtener mejores beneficios</span>
              </li>
              <li className="flex items-start">
                <Gift size={18} className="mr-2 text-purple-600 dark:text-purple-400 mt-0.5" />
                <span>Canjea tus puntos por descuentos en futuras compras</span>
              </li>
              <li className="flex items-start">
                <Zap size={18} className="mr-2 text-blue-600 dark:text-blue-400 mt-0.5" />
                <span>Recibe puntos extra por compartir en redes sociales o dejar reseñas</span>
              </li>
            </ul>
          </div>
          
          {/* Niveles y beneficios */}
          <div>
            <h4 className="text-lg font-medium mb-3">Niveles y beneficios</h4>
            <div className="space-y-4">
              {levels.map((level, index) => (
                <div 
                  key={level.name}
                  className={`p-3 rounded-lg border ${
                    level.name === userLevel 
                      ? 'border-yellow-500 dark:border-yellow-600' 
                      : 'border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <div className={`flex items-center ${level.color}`}>
                      <Award size={18} className="mr-2" />
                      <span className="font-medium">{level.name}</span>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {level.minPoints}+ puntos
                    </div>
                  </div>
                  <ul className="space-y-1 text-sm">
                    {level.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center">
                        <span className="mr-2">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  {level.name === userLevel && (
                    <div className="mt-2 text-sm text-yellow-600 dark:text-yellow-400 font-medium">
                      Tu nivel actual
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Términos y condiciones */}
          <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">
            <p>
              * Los puntos se acumulan por cada compra completada y verificada. Los puntos tienen una validez de 12 meses desde su obtención.
              Consulta los términos y condiciones completos del programa de fidelización.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoyaltyProgram;