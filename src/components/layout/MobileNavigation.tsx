import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDevice } from '../../hooks/useDevice';
import { Home, ShoppingBag, Search, User, Menu, X, ChevronRight, ChevronDown } from 'lucide-react';

interface MobileNavigationProps {
  categories: {
    id: string;
    name: string;
    icon?: React.ReactNode;
    subcategories?: {
      id: string;
      name: string;
    }[];
  }[];
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ categories }) => {
  const { isMobile } = useDevice();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Si no es un dispositivo móvil, no renderizar nada
  if (!isMobile) {
    return null;
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Si se cierra el menú, resetear la categoría expandida
    if (isMenuOpen) {
      setExpandedCategory(null);
    }
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  return (
    <>
      {/* Botón para abrir el menú */}
      <button
        onClick={toggleMenu}
        className="fixed bottom-20 right-6 z-40 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        aria-label="Abrir menú de navegación"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Navegación móvil fija en la parte inferior */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 z-30 shadow-lg">
        <div className="flex justify-around items-center h-16">
          <Link to="/" className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <Home size={20} />
            <span className="text-xs mt-1">Inicio</span>
          </Link>
          <Link to="/search" className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <Search size={20} />
            <span className="text-xs mt-1">Buscar</span>
          </Link>
          <Link to="/cart" className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <ShoppingBag size={20} />
            <span className="text-xs mt-1">Carrito</span>
          </Link>
          <Link to="/mi-cuenta" className="flex flex-col items-center justify-center text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
            <User size={20} />
            <span className="text-xs mt-1">Cuenta</span>
          </Link>
        </div>
      </nav>

      {/* Menú lateral */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMenu}
        aria-hidden="true"
      ></div>

      <div 
        className={`fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-white dark:bg-gray-800 z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } overflow-y-auto`}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-lg font-bold">Menú</h2>
          <button 
            onClick={toggleMenu}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Cerrar menú"
          >
            <X size={20} />
          </button>
        </div>

        <div className="py-2">
          <Link 
            to="/"
            className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={toggleMenu}
          >
            <Home size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
            <span>Inicio</span>
          </Link>

          {/* Categorías */}
          <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
            <h3 className="px-4 py-2 text-sm font-medium text-gray-500 dark:text-gray-400">Categorías</h3>
            
            {categories.map(category => (
              <div key={category.id}>
                <div 
                  className="flex items-center justify-between px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                  onClick={() => toggleCategory(category.id)}
                >
                  <div className="flex items-center">
                    {category.icon && <span className="mr-3">{category.icon}</span>}
                    <span>{category.name}</span>
                  </div>
                  {category.subcategories && category.subcategories.length > 0 && (
                    expandedCategory === category.id ? 
                      <ChevronDown size={18} /> : 
                      <ChevronRight size={18} />
                  )}
                </div>

                {/* Subcategorías */}
                {expandedCategory === category.id && category.subcategories && (
                  <div className="bg-gray-50 dark:bg-gray-900 pl-8">
                    {category.subcategories.map(subcategory => (
                      <Link
                        key={subcategory.id}
                        to={`/category/${category.id}/${subcategory.id}`}
                        className="flex items-center px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                        onClick={toggleMenu}
                      >
                        <span>{subcategory.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Enlaces adicionales */}
          <div className="border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
            <Link 
              to="/mi-cuenta"
              className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={toggleMenu}
            >
              <User size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
              <span>Mi cuenta</span>
            </Link>
            <Link 
              to="/cart"
              className="flex items-center px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700"
              onClick={toggleMenu}
            >
              <ShoppingBag size={20} className="mr-3 text-blue-600 dark:text-blue-400" />
              <span>Carrito</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileNavigation;