import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import CompareButton from './CompareButton';
import '../../styles/ProductCard.css';

interface ProductCardProps {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  priceRange?: { min: number; max: number };
  slug: string;
  isVariable?: boolean;
  reviews?: {
    average: number;
    count: number;
  };
  tags?: string[];
  alt?: string;
  srcset?: string;
  sizes?: string;
  badge?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  category,
  imageUrl,
  price,
  originalPrice,
  priceRange,
  slug,
  isVariable,
  reviews,
  tags,
  alt,
  srcset,
  sizes,
  badge
}) => {
  const hasDiscount = originalPrice && originalPrice > price;
  const discountPercentage = hasDiscount ? Math.round((1 - price/originalPrice) * 100) : 0;
  const formatPrice = (amount: number) => amount.toLocaleString('es-CL');
  const installmentAmount = Math.ceil(price / 3);
  const { addToCart } = useCart();

  return (
    <div className="wd-product product-grid-item mb-4 w-64 bg-card dark:bg-gray-800 rounded-lg shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
      <div className="relative group">
        <div className="relative overflow-hidden rounded-t-lg">
          <Link 
            to={`/products/${slug}`}
            aria-label={`Ver detalles de ${title}`}
            className="block"
          >
            <div className="bg-gray-100 dark:bg-gray-900 h-64 flex items-center justify-center">
              <img
                src={imageUrl}
                alt={alt || title}
                className="w-full h-64 object-contain transform transition-transform duration-500 group-hover:scale-110 rounded-t-lg"
                loading="lazy"
                width="256"
                height="256"
                decoding="async"
                fetchpriority="low"
              />
            </div>
            {hasDiscount && (
              <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
                -{discountPercentage}%
              </div>
            )}
          </Link>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
            <div className="w-full p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <button 
                className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-102"
                aria-label={`Añadir ${title} al carrito`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart({id, title, category, imageUrl, price, slug});
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                <span>Añadir al carrito</span>
              </button>
            </div>
          </div>
          
          <div className="absolute top-2 left-2 flex space-x-2">
            <CompareButton productId={id} />
          </div>
          
          {badge && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
              {badge}
            </div>
          )}
        </div>
        
        <div className="product-element-bottom p-4">
          <div className="flex items-start justify-between mb-1">
            <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
              {category}
            </span>
            {tags && tags.length > 0 && (
              <span className="text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-full">
                {tags[0]}
              </span>
            )}
          </div>
          
          <h3 className="product-title text-lg font-bold text-primary dark:text-gray-100 line-clamp-2 h-12 mb-2">
            <Link 
              to={`/products/${slug}`}
              className="hover:text-accent focus:outline-none focus:underline transition-colors duration-200"
            >
              {title}
            </Link>
          </h3>
          
          <div className="price-container mt-2 flex items-end justify-between">
            <div>
              {isVariable && priceRange ? (
                <span className="current-price text-primary dark:text-gray-100 font-bold">
                  $ {formatPrice(priceRange.min)} - $ {formatPrice(priceRange.max)}
                </span>
              ) : (
                <div className="flex items-center">
                  <span className="current-price text-primary dark:text-gray-100 font-bold text-lg">$ {formatPrice(price)}</span>
                  {hasDiscount && (
                    <span className="ml-2 text-sm text-gray-500 dark:text-gray-400 line-through">
                      $ {formatPrice(originalPrice)}
                    </span>
                  )}
                </div>
              )}
              <div className="mt-0.5">
                <span className="text-gray-600 dark:text-gray-400 text-xs">3 cuotas de</span>
                <span className="text-blue-600 dark:text-blue-400 font-semibold ml-1 text-sm">$ {formatPrice(installmentAmount)}</span>
              </div>
              <span className="text-gray-500 dark:text-gray-400 text-xs">IVA incluido</span>
            </div>
            
            {reviews && (
              <div className="flex flex-col items-end">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      className={`w-3 h-3 ${i < reviews.average ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
                      fill="currentColor" 
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">({reviews.count})</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Optimización con React.memo para evitar renderizados innecesarios
export default React.memo(ProductCard, (prevProps, nextProps) => {
  // Solo re-renderizar si cambian estas propiedades
  return (
    prevProps.id === nextProps.id &&
    prevProps.price === nextProps.price &&
    prevProps.title === nextProps.title &&
    prevProps.imageUrl === nextProps.imageUrl
  );
});
