import React, { useContext, useState, useEffect, useRef } from 'react';
import { ThemeContext } from '../../contexts/ThemeContext';

interface MarqueeAnnouncementProps {
  messages: string[];
  speed?: number; // segundos para completar un ciclo
  backgroundColor?: string;
  textColor?: string;
  pauseOnHover?: boolean;
  animationType?: 'scroll' | 'fade' | 'slide';
  highlightColor?: string;
  showIcons?: boolean;
  transitionEffect?: boolean;
}

const MarqueeAnnouncement: React.FC<MarqueeAnnouncementProps> = ({
  messages,
  speed = 15,
  backgroundColor,
  textColor = 'white',
  pauseOnHover = true,
  animationType = 'scroll',
  highlightColor,
  showIcons = false,
  transitionEffect = true,
}) => {
  const { theme } = useContext(ThemeContext);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' && 
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ).current;
  
  // Usar colores del tema si no se proporcionan específicamente
  const bgColor = backgroundColor || (theme === 'dark' ? 'from-blue-800 via-blue-900 to-blue-800' : 'from-blue-600 via-blue-800 to-blue-600');
  const txtColor = textColor || (theme === 'dark' ? 'white' : 'white');
  const highlight = highlightColor || (theme === 'dark' ? 'text-yellow-300' : 'text-yellow-300');

  // Asegurarse de que el último elemento no tenga el punto separador
  const lastIndex = messages.length - 1;

  // Efecto para la animación de tipo fade o slide
  useEffect(() => {
    if (animationType === 'scroll' || prefersReducedMotion) return;
    
    const interval = setInterval(() => {
      if (!isPaused) {
        setActiveIndex((prevIndex) => (prevIndex + 1) % messages.length);
      }
    }, speed * 1000 / messages.length);
    
    return () => clearInterval(interval);
  }, [animationType, messages.length, speed, isPaused, prefersReducedMotion]);

  // Iconos para diferentes tipos de mensajes
  const getIcon = (index: number) => {
    if (!showIcons) return null;
    
    const icons = [
      <svg key="check" className="inline-block w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>,
      <svg key="star" className="inline-block w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>,
      <svg key="bell" className="inline-block w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"></path></svg>,
      <svg key="gift" className="inline-block w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 5a3 3 0 015-2.236A3 3 0 0114.83 6H16a2 2 0 110 4h-5V9a1 1 0 10-2 0v1H4a2 2 0 110-4h1.17C5.06 5.687 5 5.35 5 5zm4 1V5a1 1 0 10-1 1h1zm3 0a1 1 0 10-1-1v1h1z" clipRule="evenodd"></path><path d="M9 11H3v5a2 2 0 002 2h4v-7zm2 7h4a2 2 0 002-2v-5h-6v7z"></path></svg>
    ];
    
    return icons[index % icons.length];
  };

  // Renderizar el contenido según el tipo de animación
  const renderContent = () => {
    if (animationType === 'scroll' || prefersReducedMotion) {
      return (
        <ul 
          className={`flex whitespace-nowrap animate-[marqueeScroll_${speed}s_linear_infinite] ${pauseOnHover ? 'hover:pause' : ''} text-${txtColor} text-sm font-bold py-2`}
          onMouseEnter={() => pauseOnHover && setIsPaused(true)}
          onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        >
          {messages.map((message, index) => (
            <li key={index} className={`inline-block px-5 ${index !== lastIndex ? "after:content-['•'] after:ml-5 after:text-white after:font-normal" : ""}`}>
              {showIcons && getIcon(index)}
              <span className={`${index % 2 === 0 && highlightColor ? highlight : ''}`}>{message}</span>
            </li>
          ))}
          {/* Duplicar mensajes para crear efecto continuo */}
          {messages.map((message, index) => (
            <li key={`dup-${index}`} className={`inline-block px-5 ${index !== lastIndex ? "after:content-['•'] after:ml-5 after:text-white after:font-normal" : ""}`} aria-hidden="true">
              {showIcons && getIcon(index)}
              <span className={`${index % 2 === 0 && highlightColor ? highlight : ''}`}>{message}</span>
            </li>
          ))}
        </ul>
      );
    } else {
      // Animación de tipo fade o slide
      return (
        <div 
          className="relative h-8 overflow-hidden py-2"
          onMouseEnter={() => pauseOnHover && setIsPaused(true)}
          onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        >
          {messages.map((message, index) => (
            <div 
              key={index}
              className={`absolute w-full text-center transition-all duration-500 ease-in-out ${
                animationType === 'fade' 
                  ? (activeIndex === index ? 'opacity-100' : 'opacity-0') 
                  : (activeIndex === index 
                      ? 'translate-y-0 opacity-100' 
                      : index < activeIndex 
                        ? '-translate-y-full opacity-0' 
                        : 'translate-y-full opacity-0')
              }`}
              aria-hidden={activeIndex !== index}
            >
              {showIcons && getIcon(index)}
              <span className={`${index % 2 === 0 && highlightColor ? highlight : ''} text-${txtColor} text-sm font-bold`}>
                {message}
              </span>
            </div>
          ))}
        </div>
      );
    }
  };

  // Efecto de transición para el fondo
  const transitionClass = transitionEffect ? 'transition-all duration-300 ease-in-out' : '';

  return (
    <div 
      ref={containerRef}
      className={`w-full overflow-hidden bg-gradient-to-r ${bgColor} bg-[length:300%_100%] animate-[bgAnimation_3.5s_linear_infinite] ${transitionClass}`} 
      role="marquee"
      aria-live="polite"
    >
      <div className="relative">
        {renderContent()}
      </div>
      <style jsx global>{`
        @keyframes bgAnimation {
          0% { background-position: 0%; }
          50% { background-position: 150%; }
          100% { background-position: 300%; }
        }
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .pause {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[marqueeScroll_${speed}s_linear_infinite\\],
          .animate-\\[bgAnimation_3\\.5s_linear_infinite\\] {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default MarqueeAnnouncement;