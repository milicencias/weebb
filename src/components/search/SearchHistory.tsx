import React from 'react';
import { Clock, X } from 'lucide-react';
import { useSearchHistory } from '../../services/searchHistoryService';

interface SearchHistoryProps {
  onSelectQuery: (query: string) => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ onSelectQuery }) => {
  const { searchHistory, removeFromHistory, clearHistory } = useSearchHistory();

  if (searchHistory.length === 0) {
    return null;
  }

  // Formatear la fecha para mostrarla de forma amigable
  const formatDate = (timestamp: number): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.round(diffMs / 60000);
    const diffHours = Math.round(diffMs / 3600000);
    const diffDays = Math.round(diffMs / 86400000);

    if (diffMins < 60) {
      return `hace ${diffMins} ${diffMins === 1 ? 'minuto' : 'minutos'}`;
    } else if (diffHours < 24) {
      return `hace ${diffHours} ${diffHours === 1 ? 'hora' : 'horas'}`;
    } else if (diffDays < 7) {
      return `hace ${diffDays} ${diffDays === 1 ? 'día' : 'días'}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="mt-2 px-2">
      <div className="flex justify-between items-center mb-1">
        <div className="text-xs text-gray-500 flex items-center">
          <Clock size={12} className="mr-1" />
          Búsquedas recientes
        </div>
        <button
          onClick={clearHistory}
          className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Limpiar historial
        </button>
      </div>
      <div className="space-y-1 max-h-40 overflow-y-auto">
        {searchHistory.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-1 px-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
          >
            <button
              className="flex-grow text-left text-sm text-gray-700 dark:text-gray-300 truncate"
              onClick={() => onSelectQuery(item.query)}
            >
              {item.query}
              <span className="ml-2 text-xs text-gray-400">{formatDate(item.timestamp)}</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFromHistory(item.query);
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1"
              aria-label="Eliminar búsqueda"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;