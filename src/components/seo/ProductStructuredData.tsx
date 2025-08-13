import React from 'react';

interface ProductStructuredDataProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    currency?: string;
    imageUrl: string;
    category?: string;
    brand?: string;
    sku?: string;
    availability?: 'InStock' | 'OutOfStock' | 'PreOrder';
    url?: string;
    reviews?: {
      average: number;
      count: number;
    };
    aggregateRating?: {
      ratingValue: number;
      reviewCount: number;
    };
    offers?: {
      price: number;
      priceCurrency: string;
      availability: string;
      url?: string;
      priceValidUntil?: string;
      seller?: {
        name: string;
      };
    }[];
  };
}

/**
 * Componente para generar datos estructurados de productos según schema.org
 * Mejora el SEO proporcionando información detallada para los motores de búsqueda
 */
const ProductStructuredData: React.FC<ProductStructuredDataProps> = ({ product }) => {
  const baseUrl = window.location.origin;
  const productUrl = product.url || `${baseUrl}/products/${product.id}`;
  
  // Construir el objeto de datos estructurados
  const structuredData = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.imageUrl,
    sku: product.sku || product.id,
    mpn: product.id,
    ...(product.brand && { brand: {
      '@type': 'Brand',
      name: product.brand
    }}),
    ...(product.reviews && product.reviews.count > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.reviews.average,
        reviewCount: product.reviews.count
      }
    }),
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: product.currency || 'CLP',
      price: product.price,
      priceValidUntil: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
      availability: `https://schema.org/${product.availability || 'InStock'}`,
      seller: {
        '@type': 'Organization',
        name: 'Tienda de Licencias Digitales'
      }
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default ProductStructuredData;