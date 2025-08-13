import { useState, useEffect } from 'react';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isLandscape: boolean;
  isPortrait: boolean;
  screenWidth: number;
  screenHeight: number;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  orientation: 'landscape' | 'portrait';
}

/**
 * Hook personalizado para detectar información del dispositivo y orientación
 * @returns Objeto con información del dispositivo
 */
export const useDevice = (): DeviceInfo => {
  const getDeviceInfo = (): DeviceInfo => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isLandscape = width > height;
    
    // Determinar tipo de dispositivo basado en el ancho de pantalla
    const isMobile = width < 768;
    const isTablet = width >= 768 && width < 1024;
    const isDesktop = width >= 1024;
    
    return {
      isMobile,
      isTablet,
      isDesktop,
      isLandscape,
      isPortrait: !isLandscape,
      screenWidth: width,
      screenHeight: height,
      deviceType: isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop',
      orientation: isLandscape ? 'landscape' : 'portrait'
    };
  };
  
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(getDeviceInfo());
  
  useEffect(() => {
    // Función para actualizar la información del dispositivo
    const updateDeviceInfo = () => {
      setDeviceInfo(getDeviceInfo());
    };
    
    // Escuchar cambios de tamaño de ventana y orientación
    window.addEventListener('resize', updateDeviceInfo);
    window.addEventListener('orientationchange', updateDeviceInfo);
    
    // Limpiar event listeners
    return () => {
      window.removeEventListener('resize', updateDeviceInfo);
      window.removeEventListener('orientationchange', updateDeviceInfo);
    };
  }, []);
  
  return deviceInfo;
};

export default useDevice;