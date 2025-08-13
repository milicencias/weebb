import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  customPaths?: {
    path: string;
    label: string;
  }[];
  showHome?: boolean;
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  customPaths,
  showHome = true,
  className = ''
}) => {
  const location = useLocation();
  
  // Generar rutas a partir de la URL actual
  const generatePaths = () => {
    if (customPaths) {
      return customPaths;
    }
    
    const paths = [];
    const pathnames = location.pathname.split('/').filter(x => x);
    
    let currentPath = '';
    
    pathnames.forEach((path, index) => {
      currentPath += `/${path}`;
      
      // Convertir el path a un formato más legible
      const label = path
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      paths.push({
        path: currentPath,
        label
      });
    });
    
    return paths;
  };
  
  const paths = generatePaths();
  
  // Si no hay rutas y no se muestra el inicio, no renderizar nada
  if (paths.length === 0 && !showHome) {
    return null;
  }
  
  // Generar datos estructurados para SEO
  const generateStructuredData = () => {
    const items = [];
    
    if (showHome) {
      items.push({
        '@type': 'ListItem',
        'position': 1,
        'name': 'Inicio',
        'item': window.location.origin
      });
    }
    
    paths.forEach((path, index) => {
      items.push({
        '@type': 'ListItem',
        'position': showHome ? index + 2 : index + 1,
        'name': path.label,
        'item': `${window.location.origin}${path.path}`
      });
    });
    
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': items
    };
  };
  
  return (
    <nav aria-label="Breadcrumb" className={`py-3 ${className}`}>
      <ol className="flex flex-wrap items-center text-sm text-gray-600 dark:text-gray-400">
        {showHome && (
          <li className="flex items-center">
            <Link 
              to="/" 
              className="flex items-center hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label="Ir a la página de inicio"
            >
              <Home size={16} className="mr-1" />
              <span>Inicio</span>
            </Link>
            {paths.length > 0 && (
              <ChevronRight size={16} className="mx-2 text-gray-400" aria-hidden="true" />
            )}
          </li>
        )}
        
        {paths.map((path, index) => (
          <li key={path.path} className="flex items-center">
            {index === paths.length - 1 ? (
              <span className="font-medium text-gray-800 dark:text-gray-200" aria-current="page">
                {path.label}
              </span>
            ) : (
              <>
                <Link 
                  to={path.path} 
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {path.label}
                </Link>
                <ChevronRight size={16} className="mx-2 text-gray-400" aria-hidden="true" />
              </>
            )}
          </li>
        ))}
      </ol>
      
      {/* Datos estructurados para SEO */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateStructuredData()) }}
      />
    </nav>
  );
};

export default Breadcrumbs;