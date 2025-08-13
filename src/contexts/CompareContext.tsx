import React, { createContext, useState, useContext, useEffect } from 'react';
import { Product } from '../types/product';
import { getProductById } from '../data/products';

interface CompareContextType {
  compareItems: Product[];
  addToCompare: (productId: string) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Inicializar la lista de comparación desde localStorage si existe
  const [compareItems, setCompareItems] = useState<Product[]>(() => {
    const savedItems = localStorage.getItem('compareItems');
    if (savedItems) {
      const itemIds = JSON.parse(savedItems) as string[];
      return itemIds.map(id => {
        const product = getProductById(id);
        return product as Product;
      }).filter(Boolean);
    }
    return [];
  });

  // Guardar la lista de comparación en localStorage cuando cambie
  useEffect(() => {
    const itemIds = compareItems.map(item => item.id);
    localStorage.setItem('compareItems', JSON.stringify(itemIds));
  }, [compareItems]);

  // Añadir un producto a la comparación
  const addToCompare = (productId: string) => {
    // Limitar a 4 productos para comparar
    if (compareItems.length >= 4) {
      return;
    }
    
    // Verificar si el producto ya está en la lista
    if (compareItems.some(item => item.id === productId)) {
      return;
    }
    
    const product = getProductById(productId);
    if (product) {
      setCompareItems(prev => [...prev, product]);
    }
  };

  // Eliminar un producto de la comparación
  const removeFromCompare = (productId: string) => {
    setCompareItems(prev => prev.filter(item => item.id !== productId));
  };

  // Vaciar la lista de comparación
  const clearCompare = () => {
    setCompareItems([]);
  };

  // Verificar si un producto está en la lista de comparación
  const isInCompare = (productId: string) => {
    return compareItems.some(item => item.id === productId);
  };

  // Alternar un producto en la lista de comparación
  const toggleCompare = (productId: string) => {
    if (isInCompare(productId)) {
      removeFromCompare(productId);
    } else {
      addToCompare(productId);
    }
  };

  return (
    <CompareContext.Provider value={{
      compareItems,
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
      toggleCompare
    }}>
      {children}
    </CompareContext.Provider>
  );
};

// Hook personalizado para usar la comparación
export const useCompare = (): CompareContextType => {
  const context = useContext(CompareContext);
  if (context === undefined) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};