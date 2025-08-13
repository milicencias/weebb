import { useState, useEffect } from 'react';

interface ScrollInfo {
  scrollY: number;
  scrollX: number;
  direction: 'up' | 'down' | 'none';
  isScrolling: boolean;
  isAtTop: boolean;
  isAtBottom: boolean;
  scrollPercentage: number;
}

/**
 * Hook personalizado para detectar información del scroll
 * @param threshold Umbral para considerar que se está haciendo scroll (en píxeles)
 * @param delay Tiempo de espera para considerar que se ha detenido el scroll (en ms)
 * @returns Objeto con información del scroll
 */
export const useScroll = (threshold = 10, delay = 200): ScrollInfo => {
  const [scrollInfo, setScrollInfo] = useState<ScrollInfo>({
    scrollY: 0,
    scrollX: 0,
    direction: 'none',
    isScrolling: false,
    isAtTop: true,
    isAtBottom: false,
    scrollPercentage: 0
  });
  
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timer: NodeJS.Timeout | null = null;
    
    const calculateScrollPercentage = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollPosition = window.scrollY;
      
      // Evitar división por cero
      if (documentHeight === windowHeight) {
        return 0;
      }
      
      return (scrollPosition / (documentHeight - windowHeight)) * 100;
    };
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentScrollX = window.scrollX;
      const isAtTop = currentScrollY < threshold;
      const isAtBottom = window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - threshold;
      
      // Determinar dirección del scroll
      const direction = currentScrollY > lastScrollY ? 'down' : 
                        currentScrollY < lastScrollY ? 'up' : 'none';
      
      // Actualizar estado
      setScrollInfo({
        scrollY: currentScrollY,
        scrollX: currentScrollX,
        direction,
        isScrolling: true,
        isAtTop,
        isAtBottom,
        scrollPercentage: calculateScrollPercentage()
      });
      
      // Actualizar último valor de scroll
      lastScrollY = currentScrollY;
      
      // Reiniciar el temporizador
      if (timer) {
        clearTimeout(timer);
      }
      
      // Establecer un nuevo temporizador para detectar cuando se detiene el scroll
      timer = setTimeout(() => {
        setScrollInfo(prev => ({
          ...prev,
          isScrolling: false
        }));
      }, delay);
    };
    
    // Inicializar con los valores actuales
    handleScroll();
    
    // Agregar event listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Limpiar event listener y temporizador
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [threshold, delay]);
  
  return scrollInfo;
};

export default useScroll;