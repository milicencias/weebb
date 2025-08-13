import React from 'react';

interface OrganizationStructuredDataProps {
  name?: string;
  logo?: string;
  url?: string;
  sameAs?: string[];
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  contactPoint?: {
    telephone?: string;
    contactType?: string;
    email?: string;
    areaServed?: string;
    availableLanguage?: string[];
  };
}

/**
 * Componente para generar datos estructurados de la organización según schema.org
 * Mejora el SEO proporcionando información detallada sobre la empresa
 */
const OrganizationStructuredData: React.FC<OrganizationStructuredDataProps> = ({
  name = 'Tienda de Licencias Digitales',
  logo = 'https://mislicencias.com/logo.png',
  url = 'https://mislicencias.com',
  sameAs = [],
  address = {},
  contactPoint = {}
}) => {
  // Construir el objeto de datos estructurados
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo,
    ...(sameAs.length > 0 && { sameAs }),
    ...(Object.keys(address).length > 0 && {
      address: {
        '@type': 'PostalAddress',
        ...address
      }
    }),
    ...(Object.keys(contactPoint).length > 0 && {
      contactPoint: {
        '@type': 'ContactPoint',
        ...contactPoint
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

export default OrganizationStructuredData;