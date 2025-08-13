import { create } from 'zustand';

// Definir un store simple para evitar errores
interface SimpleState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useSimpleStore = create<SimpleState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));

export default useSimpleStore;