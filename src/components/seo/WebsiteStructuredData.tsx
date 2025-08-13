import React from 'react';

interface WebsiteStructuredDataProps {
  name?: string;
  alternateName?: string;
  url?: string;
  description?: string;
  searchAction?: {
    target: string;
  };
}

/**
 * Componente para generar datos estructurados del sitio web según schema.org
 * Mejora el SEO proporcionando información detallada sobre el sitio web
 */
const WebsiteStructuredData: React.FC<WebsiteStructuredDataProps> = ({
  name = 'Tienda de Licencias Digitales',
  alternateName = 'Mis Licencias',
  url = 'https://mislicencias.com',
  description = 'Tienda online especializada en licencias digitales de software',
  searchAction
}) => {
  // Construir el objeto de datos estructurados
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    alternateName,
    url,
    description,
    ...(searchAction && {
      potentialAction: {
        '@type': 'SearchAction',
        target: searchAction.target,
        'query-input': 'required name=search_term_string'
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default WebsiteStructuredData;