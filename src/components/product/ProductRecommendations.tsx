import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductCard } from '../product';
import { Product } from '../../types/product';
import { useDevice } from '../../hooks';

interface ProductRecommendationsProps {
  title?: string;
  products: Product[];
  type?: 'related' | 'popular' | 'recently-viewed' | 'similar';
  showArrows?: boolean;
  maxItems?: number;
}

/**
 * Componente para mostrar recomendaciones de productos
 * Soporta diferentes tipos de recomendaciones y navegación con flechas
 */
const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({
  title = 'Productos recomendados',
  products,
  type = 'related',
  showArrows = true,
  maxItems = 4
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isMobile, isTablet } = useDevice();
  
  // Determinar cuántos productos mostrar por vez según el dispositivo
  const itemsPerView = isMobile ? 1 : isTablet ? 2 : 4;
  const totalItems = products.length;
  const maxIndex = Math.max(0, totalItems - itemsPerView);
  
  // Productos visibles actualmente
  const visibleProducts = products.slice(currentIndex, currentIndex + itemsPerView);
  
  // Navegar a la izquierda
  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - itemsPerView));
  };
  
  // Navegar a la derecha
  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + itemsPerView));
  };
  
  // Determinar el título según el tipo
  const getTitle = () => {
    switch (type) {
      case 'related':
        return 'Productos relacionados';
      case 'popular':
        return 'Productos populares';
      case 'recently-viewed':
        return 'Vistos recientemente';
      case 'similar':
        return 'Productos similares';
      default:
        return title;
    }
  };
  
  // Si no hay productos, no mostrar nada
  if (products.length === 0) {
    return null;
  }
  
  return (
    <div className="my-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{getTitle()}</h2>
        
        {showArrows && totalItems > itemsPerView && (
          <div className="flex space-x-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Productos anteriores"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Productos siguientes"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
      
      <div className="relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleProducts.map(product => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              category={product.category}
              imageUrl={product.imageUrl}
              price={product.price}
              originalPrice={product.originalPrice}
              slug={product.slug}
              reviews={product.reviews}
              tags={product.tags}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductRecommendations;