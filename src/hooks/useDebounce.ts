import { useState, useEffect } from 'react';

/**
 * Hook personalizado para debounce de valores
 * Útil para retrasar la ejecución de operaciones costosas como búsquedas
 * @param value Valor a debounce
 * @param delay Tiempo de espera en ms
 * @returns Valor debounced
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Establecer un temporizador para actualizar el valor debounced después del delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Limpiar el temporizador si el valor cambia antes del delay
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;