import { useSimpleStore } from '../store/simpleStore';

/**
 * Hook personalizado para seleccionar partes específicas del estado global
 * Evita renderizados innecesarios al seleccionar solo lo que se necesita
 * @param selector Función selectora que extrae la parte del estado que se necesita
 * @returns La parte seleccionada del estado
 */
export function useStoreSelector<T>(selector: (state: ReturnType<typeof useSimpleStore>) => T): T {
  return useSimpleStore(selector);
}

// Importar los hooks originales en lugar de redefinirlos
import { useCart as originalUseCart } from '../contexts/CartContext';

import { useCompare as originalUseCompare } from '../contexts/CompareContext';
import { useNotifications as originalUseNotifications } from '../contexts/NotificationContext';

export const useThemeStore = () => useStoreSelector(state => ({
  current: state.theme,
  toggle: state.toggleTheme
}));

// Re-exportar los hooks originales
export { originalUseCart as useCart };
export { originalUseCompare as useCompare };
export { originalUseNotifications as useNotifications };

export default useStoreSelector;