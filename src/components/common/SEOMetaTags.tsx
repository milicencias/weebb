import React, { useEffect } from 'react';
// Importamos Helmet de manera condicional para evitar errores
let Helmet: any;
try {
  // Intentamos importar react-helmet
  Helmet = require('react-helmet').Helmet;
} catch (error) {
  // Si falla, creamos un componente de reemplazo
  Helmet = ({ children }: { children: React.ReactNode }) => <>{children}</>;
}

interface SEOMetaTagsProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'product' | 'article';
  productData?: {
    price?: number;
    currency?: string;
    availability?: 'in stock' | 'out of stock' | 'preorder';
    brand?: string;
    sku?: string;
  };
  canonicalUrl?: string;
}

const SEOMetaTags: React.FC<SEOMetaTagsProps> = ({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  productData,
  canonicalUrl
}) => {
  const siteTitle = 'Tienda de Licencias Digitales';
  const fullTitle = `${title} | ${siteTitle}`;
  const siteUrl = 'https://mislicencias.com'; // Reemplazar con la URL real del sitio
  const defaultImage = `${siteUrl}/logo.png`; // Imagen por defecto para compartir
  
  // Actualizar el título del documento directamente si no está disponible Helmet
  useEffect(() => {
    if (typeof Helmet !== 'function') {
      document.title = fullTitle;
    }
  }, [fullTitle]);
  
  // Generar datos estructurados para SEO
  const generateStructuredData = () => {
    if (type === 'product' && productData) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: title,
        description: description,
        image: image || defaultImage,
        ...(productData.sku && { sku: productData.sku }),
        ...(productData.brand && { brand: {
          '@type': 'Brand',
          name: productData.brand
        }}),
        ...(productData.price && { offers: {
          '@type': 'Offer',
          price: productData.price,
          priceCurrency: productData.currency || 'CLP',
          availability: `https://schema.org/${productData.availability?.replace(/\s/g, '') || 'InStock'}`
        }})
      };
    }
    
    return {
      '@context': 'https://schema.org',
      '@type': type === 'article' ? 'Article' : 'WebPage',
      headline: title,
      description: description,
      image: image || defaultImage,
      url: url || canonicalUrl || window.location.href
    };
  };
  
  const structuredData = generateStructuredData();
  
  return (
    <>
      {typeof Helmet === 'function' ? (
        <Helmet>
          <title>{fullTitle}</title>
          <meta name="description" content={description} />
          {keywords && <meta name="keywords" content={keywords} />}
          
          {/* Open Graph / Facebook */}
          <meta property="og:type" content={type} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          {image && <meta property="og:image" content={image} />}
          {url && <meta property="og:url" content={url} />}
          
          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          {image && <meta name="twitter:image" content={image} />}
          
          {/* Canonical URL */}
          {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
          
          {/* Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Helmet>
      ) : null}
    </>
  );
};

export default SEOMetaTags;