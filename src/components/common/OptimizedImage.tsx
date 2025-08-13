import React, { useState } from 'react';
import { SkeletonLoader } from './';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  sizes?: string;
  loading?: 'lazy' | 'eager';
  onClick?: () => void;
  aspectRatio?: string;
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  placeholder?: string;
  blurhash?: string;
}

/**
 * Componente de imagen optimizada que soporta lazy loading, diferentes tamaños,
 * placeholders y estados de carga.
 */
const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  width,
  height,
  sizes = '100vw',
  loading = 'lazy',
  onClick,
  aspectRatio = 'auto',
  objectFit = 'cover',
  placeholder = 'blur',
  blurhash
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Generar srcset para imágenes responsive
  const generateSrcSet = () => {
    // Si la URL es de Cloudinary, podemos generar diferentes tamaños
    if (src.includes('cloudinary.com')) {
      const baseUrl = src.split('/upload/')[0] + '/upload/';
      const imagePath = src.split('/upload/')[1];
      
      return [
        `${baseUrl}w_320/${imagePath} 320w`,
        `${baseUrl}w_640/${imagePath} 640w`,
        `${baseUrl}w_960/${imagePath} 960w`,
        `${baseUrl}w_1280/${imagePath} 1280w`,
        `${baseUrl}w_1920/${imagePath} 1920w`
      ].join(', ');
    }
    
    // Si no es Cloudinary, devolver la URL original
    return undefined;
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setError(true);
  };

  const srcset = generateSrcSet();

  return (
    <div 
      className={`relative ${className}`} 
      style={{ aspectRatio, width: width ? `${width}px` : 'auto', height: height ? `${height}px` : 'auto' }}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <SkeletonLoader type="image" className="w-full h-full" />
        </div>
      )}
      
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="sr-only">Error al cargar la imagen</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          srcSet={srcset}
          sizes={sizes}
          loading={loading}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          onClick={onClick}
          className={`w-full h-full object-${objectFit} ${isLoading ? 'opacity-0' : 'opacity-100 transition-opacity duration-300'}`}
          width={width}
          height={height}
          style={{ objectFit }}
        />
      )}
    </div>
  );
};

export default OptimizedImage;