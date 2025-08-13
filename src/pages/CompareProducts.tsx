import React from 'react';
import { useCompare } from '../contexts/CompareContext';
import { useCart } from '../contexts/CartContext';
import { X, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOMetaTags from '../components/common/SEOMetaTags';

const CompareProducts: React.FC = () => {
  const { compareItems, removeFromCompare, clearCompare } = useCompare();
  const { addToCart } = useCart();

  // Si no hay productos para comparar, mostrar mensaje
  if (compareItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <SEOMetaTags 
          title="Comparar productos" 
          description="Compare diferentes productos para encontrar el que mejor se adapte a sus necesidades."
        />
        <div className="text-center py-16">
          <h1 className="text-2xl font-bold mb-4">Comparador de productos</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">No hay productos seleccionados para comparar.</p>
          <Link 
            to="/products" 
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Explorar productos
          </Link>
        </div>
      </div>
    );
  }

  // Obtener todas las características únicas de los productos
  const allFeatures = new Set<string>();
  compareItems.forEach(product => {
    if (product.features) {
      Object.keys(product.features).forEach(feature => {
        allFeatures.add(feature);
      });
    }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <SEOMetaTags 
        title="Comparar productos" 
        description={`Compare ${compareItems.map(item => item.title).join(', ')}`}
      />
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Comparador de productos</h1>
        <button 
          onClick={clearCompare}
          className="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
        >
          Limpiar comparación
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-left w-1/4">Características</th>
              {compareItems.map(product => (
                <th key={product.id} className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-center">
                  <div className="relative">
                    <button 
                      onClick={() => removeFromCompare(product.id)}
                      className="absolute -top-2 -right-2 p-1 bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 rounded-full hover:bg-red-200 dark:hover:bg-red-800"
                      aria-label="Eliminar de comparación"
                    >
                      <X size={16} />
                    </button>
                    <img 
                      src={product.imageUrl} 
                      alt={product.title} 
                      className="w-32 h-32 object-contain mx-auto mb-2"
                      loading="lazy"
                    />
                    <Link 
                      to={`/products/${product.slug}`}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium block mb-1"
                    >
                      {product.title}
                    </Link>
                    <div className="text-lg font-bold mb-2">$ {product.price.toLocaleString()}</div>
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex items-center justify-center w-full px-3 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                    >
                      <ShoppingCart size={16} className="mr-1" />
                      Añadir
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Fila de categoría */}
            <tr>
              <td className="p-4 border-b border-gray-200 dark:border-gray-700 font-medium">Categoría</td>
              {compareItems.map(product => (
                <td key={product.id} className="p-4 border-b border-gray-200 dark:border-gray-700 text-center">
                  {product.category}
                </td>
              ))}
            </tr>
            
            {/* Filas de características */}
            {Array.from(allFeatures).map(feature => (
              <tr key={feature}>
                <td className="p-4 border-b border-gray-200 dark:border-gray-700 font-medium">
                  {feature.charAt(0).toUpperCase() + feature.slice(1).replace(/([A-Z])/g, ' $1')}
                </td>
                {compareItems.map(product => (
                  <td key={product.id} className="p-4 border-b border-gray-200 dark:border-gray-700 text-center">
                    {product.features && product.features[feature] ? (
                      typeof product.features[feature] === 'boolean' ? (
                        product.features[feature] ? (
                          <span className="text-green-600 dark:text-green-400">✓</span>
                        ) : (
                          <span className="text-red-600 dark:text-red-400">✗</span>
                        )
                      ) : (
                        product.features[feature]
                      )
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompareProducts;