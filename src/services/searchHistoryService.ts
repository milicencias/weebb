import { useState, useEffect } from 'react';

// Número máximo de búsquedas a guardar en el historial
const MAX_SEARCH_HISTORY = 10;

// Interfaz para el historial de búsqueda
export interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

// Función para guardar una búsqueda en el historial
export const saveSearchToHistory = (query: string): void => {
  if (!query || query.trim() === '') return;
  
  const normalizedQuery = query.trim().toLowerCase();
  
  // Obtener el historial actual
  const currentHistory = getSearchHistory();
  
  // Verificar si la búsqueda ya existe en el historial
  const existingIndex = currentHistory.findIndex(item => item.query.toLowerCase() === normalizedQuery);
  
  // Si existe, eliminarla para añadirla de nuevo al principio (más reciente)
  if (existingIndex >= 0) {
    currentHistory.splice(existingIndex, 1);
  }
  
  // Añadir la nueva búsqueda al principio
  const newHistory = [
    { query: normalizedQuery, timestamp: Date.now() },
    ...currentHistory
  ].slice(0, MAX_SEARCH_HISTORY); // Limitar a MAX_SEARCH_HISTORY elementos
  
  // Guardar en localStorage
  localStorage.setItem('searchHistory', JSON.stringify(newHistory));
};

// Función para obtener el historial de búsqueda
export const getSearchHistory = (): SearchHistoryItem[] => {
  try {
    const history = localStorage.getItem('searchHistory');
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error al obtener el historial de búsqueda:', error);
    return [];
  }
};

// Función para limpiar el historial de búsqueda
export const clearSearchHistory = (): void => {
  localStorage.removeItem('searchHistory');
};

// Función para eliminar una búsqueda específica del historial
export const removeSearchFromHistory = (query: string): void => {
  const normalizedQuery = query.trim().toLowerCase();
  const currentHistory = getSearchHistory();
  const newHistory = currentHistory.filter(item => item.query.toLowerCase() !== normalizedQuery);
  localStorage.setItem('searchHistory', JSON.stringify(newHistory));
};

// Hook personalizado para usar el historial de búsqueda
export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([]);
  
  // Cargar el historial al montar el componente
  useEffect(() => {
    setSearchHistory(getSearchHistory());
    
    // Función para actualizar el historial cuando cambie en localStorage
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'searchHistory') {
        setSearchHistory(getSearchHistory());
      }
    };
    
    // Escuchar cambios en localStorage
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  // Funciones para manipular el historial
  const addToHistory = (query: string) => {
    saveSearchToHistory(query);
    setSearchHistory(getSearchHistory());
  };
  
  const removeFromHistory = (query: string) => {
    removeSearchFromHistory(query);
    setSearchHistory(getSearchHistory());
  };
  
  const clearHistory = () => {
    clearSearchHistory();
    setSearchHistory([]);
  };
  
  return {
    searchHistory,
    addToHistory,
    removeFromHistory,
    clearHistory
  };
};