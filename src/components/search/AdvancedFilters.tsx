import React, { useState, useEffect } from 'react';
import { Sliders, ChevronDown, ChevronUp, Check, X } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
  count: number;
}

interface FilterGroup {
  id: string;
  name: string;
  options: FilterOption[];
}

interface PriceRange {
  min: number;
  max: number;
}

interface AdvancedFiltersProps {
  categories: FilterGroup;
  brands: FilterGroup;
  tags: FilterGroup;
  ratings: FilterGroup;
  priceRange: PriceRange;
  maxPrice: number;
  selectedFilters: {
    categories: string[];
    brands: string[];
    tags: string[];
    ratings: string[];
    price: PriceRange;
  };
  onFilterChange: (filterType: string, value: string | string[] | PriceRange) => void;
  onClearFilters: () => void;
  totalResults: number;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  categories,
  brands,
  tags,
  ratings,
  priceRange,
  maxPrice,
  selectedFilters,
  onFilterChange,
  onClearFilters,
  totalResults
}) => {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    categories: true,
    brands: true,
    price: true,
    ratings: true,
    tags: false
  });
  
  const [localPriceRange, setLocalPriceRange] = useState<PriceRange>(priceRange);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  // Detectar si es móvil
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => {
      window.removeEventListener('resize', checkIfMobile);
    };
  }, []);
  
  // Actualizar el rango de precios local cuando cambia el prop
  useEffect(() => {
    setLocalPriceRange(priceRange);
  }, [priceRange]);
  
  // Alternar la expansión de una sección
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  
  // Manejar cambios en el rango de precios
  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    const newRange = { ...localPriceRange, [type]: value };
    setLocalPriceRange(newRange);
  };
  
  // Aplicar el filtro de precio
  const applyPriceFilter = () => {
    onFilterChange('price', localPriceRange);
  };
  
  // Contar el número total de filtros seleccionados
  const countSelectedFilters = () => {
    return (
      selectedFilters.categories.length +
      selectedFilters.brands.length +
      selectedFilters.tags.length +
      selectedFilters.ratings.length +
      (selectedFilters.price.min > 0 || selectedFilters.price.max < maxPrice ? 1 : 0)
    );
  };
  
  // Renderizar una sección de filtro
  const renderFilterSection = (
    title: string,
    sectionId: string,
    options: FilterOption[],
    selectedOptions: string[],
    filterType: string
  ) => {
    const isExpanded = expandedSections[sectionId];
    
    return (
      <div className="border-b border-gray-200 dark:border-gray-700 py-4">
        <button
          className="flex justify-between items-center w-full text-left font-medium"
          onClick={() => toggleSection(sectionId)}
        >
          <span>{title}</span>
          {isExpanded ? (
            <ChevronUp size={18} className="text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-500 dark:text-gray-400" />
          )}
        </button>
        
        {isExpanded && (
          <div className="mt-2 space-y-1">
            {options.length > 0 ? (
              options.map(option => (
                <div key={option.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`${sectionId}-${option.id}`}
                    checked={selectedOptions.includes(option.id)}
                    onChange={() => {
                      const newSelected = selectedOptions.includes(option.id)
                        ? selectedOptions.filter(id => id !== option.id)
                        : [...selectedOptions, option.id];
                      onFilterChange(filterType, newSelected);
                    }}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor={`${sectionId}-${option.id}`}
                    className="ml-2 text-sm text-gray-700 dark:text-gray-300 flex-grow"
                  >
                    {option.label}
                  </label>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    ({option.count})
                  </span>
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                No hay opciones disponibles
              </div>
            )}
          </div>
        )}
      </div>
    );
  };
  
  // Renderizar la sección de rango de precios
  const renderPriceRangeSection = () => {
    const isExpanded = expandedSections.price;
    
    return (
      <div className="border-b border-gray-200 dark:border-gray-700 py-4">
        <button
          className="flex justify-between items-center w-full text-left font-medium"
          onClick={() => toggleSection('price')}
        >
          <span>Rango de precio</span>
          {isExpanded ? (
            <ChevronUp size={18} className="text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-500 dark:text-gray-400" />
          )}
        </button>
        
        {isExpanded && (
          <div className="mt-3">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-1/2">
                <label htmlFor="min-price" className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Mínimo
                </label>
                <div className="relative">
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                    $
                  </span>
                  <input
                    type="number"
                    id="min-price"
                    value={localPriceRange.min}
                    onChange={(e) => handlePriceChange('min', Number(e.target.value))}
                    min={0}
                    max={localPriceRange.max}
                    className="w-full pl-6 pr-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
                  />
                </div>
              </div>
              <div className="w-1/2">
                <label htmlFor="max-price" className="block text-xs text-gray-500 dark:text-gray-400 mb-1">
                  Máximo
                </label>
                <div className="relative">
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-400">
                    $
                  </span>
                  <input
                    type="number"
                    id="max-price"
                    value={localPriceRange.max}
                    onChange={(e) => handlePriceChange('max', Number(e.target.value))}
                    min={localPriceRange.min}
                    className="w-full pl-6 pr-2 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm dark:bg-gray-800"
                  />
                </div>
              </div>
            </div>
            
            <div className="relative mb-2">
              <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                <div
                  className="absolute h-2 bg-blue-600 rounded-full"
                  style={{
                    left: `${(localPriceRange.min / maxPrice) * 100}%`,
                    right: `${100 - (localPriceRange.max / maxPrice) * 100}%`
                  }}
                ></div>
              </div>
              <input
                type="range"
                min={0}
                max={maxPrice}
                value={localPriceRange.min}
                onChange={(e) => handlePriceChange('min', Number(e.target.value))}
                className="absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer"
              />
              <input
                type="range"
                min={0}
                max={maxPrice}
                value={localPriceRange.max}
                onChange={(e) => handlePriceChange('max', Number(e.target.value))}
                className="absolute top-0 left-0 w-full h-2 opacity-0 cursor-pointer"
              />
            </div>
            
            <button
              onClick={applyPriceFilter}
              className="mt-2 w-full py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
            >
              Aplicar
            </button>
          </div>
        )}
      </div>
    );
  };
  
  // Renderizar la sección de calificaciones
  const renderRatingsSection = () => {
    const isExpanded = expandedSections.ratings;
    
    return (
      <div className="border-b border-gray-200 dark:border-gray-700 py-4">
        <button
          className="flex justify-between items-center w-full text-left font-medium"
          onClick={() => toggleSection('ratings')}
        >
          <span>Calificaciones</span>
          {isExpanded ? (
            <ChevronUp size={18} className="text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronDown size={18} className="text-gray-500 dark:text-gray-400" />
          )}
        </button>
        
        {isExpanded && (
          <div className="mt-2 space-y-2">
            {ratings.options.map(option => (
              <div key={option.id} className="flex items-center">
                <input
                  type="checkbox"
                  id={`rating-${option.id}`}
                  checked={selectedFilters.ratings.includes(option.id)}
                  onChange={() => {
                    const newSelected = selectedFilters.ratings.includes(option.id)
                      ? selectedFilters.ratings.filter(id => id !== option.id)
                      : [...selectedFilters.ratings, option.id];
                    onFilterChange('ratings', newSelected);
                  }}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor={`rating-${option.id}`}
                  className="ml-2 flex items-center"
                >
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < parseInt(option.id)
                            ? 'text-yellow-400'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="ml-1 text-xs text-gray-500 dark:text-gray-400">
                    ({option.count})
                  </span>
                </label>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };
  
  // Contenido de los filtros
  const filtersContent = (
    <>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium">Filtros</h2>
        {countSelectedFilters() > 0 && (
          <button
            onClick={onClearFilters}
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>
      
      {/* Mostrar filtros seleccionados */}
      {countSelectedFilters() > 0 && (
        <div className="mb-4">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Filtros aplicados:</div>
          <div className="flex flex-wrap gap-2">
            {selectedFilters.categories.map(id => {
              const option = categories.options.find(opt => opt.id === id);
              return option ? (
                <div
                  key={`cat-${id}`}
                  className="flex items-center bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded-full px-2 py-1"
                >
                  <span>{option.label}</span>
                  <button
                    onClick={() => {
                      const newSelected = selectedFilters.categories.filter(catId => catId !== id);
                      onFilterChange('categories', newSelected);
                    }}
                    className="ml-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : null;
            })}
            
            {selectedFilters.brands.map(id => {
              const option = brands.options.find(opt => opt.id === id);
              return option ? (
                <div
                  key={`brand-${id}`}
                  className="flex items-center bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full px-2 py-1"
                >
                  <span>{option.label}</span>
                  <button
                    onClick={() => {
                      const newSelected = selectedFilters.brands.filter(brandId => brandId !== id);
                      onFilterChange('brands', newSelected);
                    }}
                    className="ml-1 text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : null;
            })}
            
            {selectedFilters.tags.map(id => {
              const option = tags.options.find(opt => opt.id === id);
              return option ? (
                <div
                  key={`tag-${id}`}
                  className="flex items-center bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full px-2 py-1"
                >
                  <span>{option.label}</span>
                  <button
                    onClick={() => {
                      const newSelected = selectedFilters.tags.filter(tagId => tagId !== id);
                      onFilterChange('tags', newSelected);
                    }}
                    className="ml-1 text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : null;
            })}
            
            {selectedFilters.ratings.map(id => (
              <div
                key={`rating-${id}`}
                className="flex items-center bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded-full px-2 py-1"
              >
                <span>{id}+ estrellas</span>
                <button
                  onClick={() => {
                    const newSelected = selectedFilters.ratings.filter(ratingId => ratingId !== id);
                    onFilterChange('ratings', newSelected);
                  }}
                  className="ml-1 text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            
            {(selectedFilters.price.min > 0 || selectedFilters.price.max < maxPrice) && (
              <div className="flex items-center bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-xs rounded-full px-2 py-1">
                <span>
                  ${selectedFilters.price.min.toLocaleString()} - ${selectedFilters.price.max.toLocaleString()}
                </span>
                <button
                  onClick={() => {
                    onFilterChange('price', { min: 0, max: maxPrice });
                  }}
                  className="ml-1 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      
      {/* Secciones de filtros */}
      {renderFilterSection('Categorías', 'categories', categories.options, selectedFilters.categories, 'categories')}
      {renderFilterSection('Marcas', 'brands', brands.options, selectedFilters.brands, 'brands')}
      {renderPriceRangeSection()}
      {renderRatingsSection()}
      {renderFilterSection('Etiquetas', 'tags', tags.options, selectedFilters.tags, 'tags')}
      
      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        Mostrando {totalResults} resultados
      </div>
    </>
  );
  
  // Versión móvil
  if (isMobile) {
    return (
      <>
        <div className="mb-4 flex justify-between items-center">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="flex items-center px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-md text-sm"
          >
            <Sliders size={16} className="mr-2" />
            Filtros
            {countSelectedFilters() > 0 && (
              <span className="ml-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {countSelectedFilters()}
              </span>
            )}
          </button>
          
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {totalResults} resultados
          </div>
        </div>
        
        {/* Modal de filtros móvil */}
        {showMobileFilters && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex flex-col">
            <div className="bg-white dark:bg-gray-900 p-4 flex-grow overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium">Filtros</h2>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <X size={24} />
                </button>
              </div>
              
              {filtersContent}
            </div>
            
            <div className="bg-white dark:bg-gray-900 p-4 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Ver {totalResults} resultados
              </button>
            </div>
          </div>
        )}
      </>
    );
  }
  
  // Versión de escritorio
  return (
    <div className="w-64 pr-6">
      {filtersContent}
    </div>
  );
};

export default AdvancedFilters;