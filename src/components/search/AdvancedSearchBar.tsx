import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Clock, Loader2 } from 'lucide-react';
import { useSearch } from '../../hooks';
import { searchProducts, getSimilarProducts } from '../../services/searchService';
import { Product } from '../../types/product';
import { useDebounce } from '../../hooks/useDebounce';

interface AdvancedSearchBarProps {
  placeholder?: string;
  className?: string;
  onSearch?: (query: string) => void;
  showHistory?: boolean;
  autoFocus?: boolean;
}

const AdvancedSearchBar: React.FC<AdvancedSearchBarProps> = ({
  placeholder = 'Buscar productos, categorías, marcas...',
  className = '',
  onSearch,
  showHistory = true,
  autoFocus = false
}) => {
  const navigate = useNavigate();
  const { query, setQuery, history, removeFromHistory, clearHistory } = useSearch();
  const [inputValue, setInputValue] = useState(query);
  const debouncedValue = useDebounce(inputValue, 300);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [popularSearches] = useState(['Windows', 'Office', 'Adobe', 'Antivirus', 'AutoCAD']);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Manejar cambios en el input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (e.target.value.trim() === '') {
      setResults([]);
      setSuggestions([]);
    }
  };

  // Manejar la búsqueda cuando se presiona Enter
  const handleSearch = () => {
    if (inputValue.trim() === '') return;
    
    setQuery(inputValue);
    if (onSearch) {
      onSearch(inputValue);
    } else {
      navigate(`/search?q=${encodeURIComponent(inputValue)}`);
    }
    setIsOpen(false);
  };

  // Manejar clic en un resultado
  const handleResultClick = (slug: string) => {
    setIsOpen(false);
    navigate(`/products/${slug}`);
  };

  // Manejar clic en una búsqueda del historial
  const handleHistoryClick = (historyQuery: string) => {
    setInputValue(historyQuery);
    setQuery(historyQuery);
    if (onSearch) {
      onSearch(historyQuery);
    } else {
      navigate(`/search?q=${encodeURIComponent(historyQuery)}`);
    }
    setIsOpen(false);
  };

  // Manejar clic en una búsqueda popular
  const handlePopularClick = (popularQuery: string) => {
    setInputValue(popularQuery);
    setQuery(popularQuery);
    if (onSearch) {
      onSearch(popularQuery);
    } else {
      navigate(`/search?q=${encodeURIComponent(popularQuery)}`);
    }
    setIsOpen(false);
  };

  // Manejar teclas especiales
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Efecto para buscar productos cuando cambia el valor debounced
  useEffect(() => {
    const fetchResults = async () => {
      if (debouncedValue.trim() === '') {
        setResults([]);
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        // Buscar productos que coincidan con la consulta
        const searchResults = searchProducts(debouncedValue);
        setResults(searchResults);

        // Si no hay resultados, mostrar productos similares o recomendados
        if (searchResults.length === 0) {
          const similarResults = getSimilarProducts(debouncedValue, 4);
          setSuggestions(similarResults);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error('Error al buscar productos:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResults();
  }, [debouncedValue]);

  // Efecto para manejar clics fuera del componente
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current && 
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Efecto para enfocar el input cuando se abre
  useEffect(() => {
    if (isOpen && inputRef.current && autoFocus) {
      inputRef.current.focus();
    }
  }, [isOpen, autoFocus]);

  // Agrupar resultados por categoría
  const groupedResults = results.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
          <Search size={18} />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(true)}
          className="w-full px-10 py-2 border border-gray-300 dark:border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white"
          aria-label="Buscar productos"
          aria-expanded={isOpen}
          aria-controls="search-dropdown"
          role="combobox"
          aria-autocomplete="list"
        />
        {inputValue && (
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
            onClick={() => {
              setInputValue('');
              setResults([]);
              setSuggestions([]);
              if (inputRef.current) {
                inputRef.current.focus();
              }
            }}
            aria-label="Limpiar búsqueda"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          id="search-dropdown"
          className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto"
          role="listbox"
        >
          {isLoading ? (
            <div className="flex justify-center items-center p-4">
              <Loader2 size={24} className="animate-spin text-blue-600 dark:text-blue-400" />
              <span className="ml-2 text-gray-600 dark:text-gray-400">Buscando...</span>
            </div>
          ) : (
            <>
              {/* Búsquedas populares (cuando no hay consulta) */}
              {!inputValue && (
                <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Búsquedas populares</h3>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        className="text-xs bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full transition-colors"
                        onClick={() => handlePopularClick(term)}
                        role="option"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Historial de búsquedas */}
              {showHistory && history.length > 0 && !inputValue && (
                <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center">
                      <Clock size={14} className="mr-1" />
                      Búsquedas recientes
                    </h3>
                    <button
                      className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                      onClick={clearHistory}
                    >
                      Limpiar
                    </button>
                  </div>
                  <ul className="space-y-1">
                    {history.slice(0, 5).map((item, index) => (
                      <li key={index} className="flex items-center justify-between">
                        <button
                          className="flex-grow text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 px-2 py-1 rounded-md w-full transition-colors"
                          onClick={() => handleHistoryClick(item.query)}
                          role="option"
                        >
                          {item.query}
                        </button>
                        <button
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromHistory(item.query);
                          }}
                          aria-label="Eliminar búsqueda"
                        >
                          <X size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Resultados de búsqueda */}
              {inputValue && results.length > 0 && (
                <div className="p-3">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {results.length} resultados encontrados
                    </h3>
                    <button
                      className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                      onClick={handleSearch}
                    >
                      Ver todos
                    </button>
                  </div>

                  {/* Resultados agrupados por categoría */}
                  {Object.entries(groupedResults).map(([category, products]) => (
                    <div key={category} className="mb-3">
                      <div className="text-xs font-semibold text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">
                        {category} ({products.length})
                      </div>
                      <ul className="mt-1">
                        {products.slice(0, 3).map((product) => (
                          <li key={product.id}>
                            <button
                              className="flex items-start w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                              onClick={() => handleResultClick(product.slug)}
                              role="option"
                            >
                              {product.imageUrl && (
                                <div className="w-10 h-10 mr-2 flex-shrink-0 border border-gray-200 dark:border-gray-700 rounded">
                                  <img
                                    src={product.imageUrl}
                                    alt={product.title}
                                    className="w-full h-full object-contain p-1"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                              <div className="flex-1 min-w-0 text-left">
                                <div className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                                  {product.title}
                                </div>
                                <div className="flex justify-between items-center">
                                  {product.tags && product.tags.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                      {product.tags.slice(0, 2).map((tag, idx) => (
                                        <span
                                          key={idx}
                                          className="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-1 rounded"
                                        >
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                  <div className="text-xs font-bold text-blue-600 dark:text-blue-400">
                                    ${typeof product.price === 'number' ? product.price.toLocaleString() : product.price}
                                  </div>
                                </div>
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Sin resultados */}
              {inputValue && results.length === 0 && !isLoading && (
                <div className="p-3">
                  <div className="text-center py-4">
                    <p className="text-gray-500 dark:text-gray-400 mb-2">
                      No se encontraron productos para "{inputValue}"
                    </p>

                    {/* Productos sugeridos */}
                    {suggestions.length > 0 && (
                      <div className="mt-3">
                        <h3 className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2 text-left">
                          Productos recomendados:
                        </h3>
                        <ul className="space-y-1">
                          {suggestions.map((product) => (
                            <li key={product.id}>
                              <button
                                className="flex items-start w-full p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                                onClick={() => handleResultClick(product.slug)}
                                role="option"
                              >
                                {product.imageUrl && (
                                  <div className="w-10 h-10 mr-2 flex-shrink-0 border border-gray-200 dark:border-gray-700 rounded">
                                    <img
                                      src={product.imageUrl}
                                      alt={product.title}
                                      className="w-full h-full object-contain p-1"
                                      loading="lazy"
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0 text-left">
                                  <div className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                                    {product.title}
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <div className="text-xs text-gray-500 dark:text-gray-400">
                                      {product.category}
                                    </div>
                                    <div className="text-xs font-bold text-blue-600 dark:text-blue-400">
                                      ${typeof product.price === 'number' ? product.price.toLocaleString() : product.price}
                                    </div>
                                  </div>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AdvancedSearchBar;