import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface AnalyticsTrackerProps {
  googleAnalyticsId?: string;
  facebookPixelId?: string;
  hotjarId?: string;
}

const AnalyticsTracker: React.FC<AnalyticsTrackerProps> = ({
  googleAnalyticsId,
  facebookPixelId,
  hotjarId
}) => {
  const location = useLocation();

  // Inicializar Google Analytics
  useEffect(() => {
    if (googleAnalyticsId) {
      // Cargar el script de Google Analytics
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`;
      document.head.appendChild(script);

      // Configurar Google Analytics
      window.dataLayer = window.dataLayer || [];
      function gtag(...args: any[]) {
        window.dataLayer.push(args);
      }
      gtag('js', new Date());
      gtag('config', googleAnalyticsId);

      return () => {
        document.head.removeChild(script);
      };
    }
  }, [googleAnalyticsId]);

  // Inicializar Facebook Pixel
  useEffect(() => {
    if (facebookPixelId) {
      // Cargar el script de Facebook Pixel
      const script = document.createElement('script');
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${facebookPixelId}');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(script);

      // Agregar noscript para usuarios sin JavaScript
      const noscript = document.createElement('noscript');
      const img = document.createElement('img');
      img.height = 1;
      img.width = 1;
      img.style.display = 'none';
      img.src = `https://www.facebook.com/tr?id=${facebookPixelId}&ev=PageView&noscript=1`;
      noscript.appendChild(img);
      document.body.appendChild(noscript);

      return () => {
        document.head.removeChild(script);
        document.body.removeChild(noscript);
      };
    }
  }, [facebookPixelId]);

  // Inicializar Hotjar
  useEffect(() => {
    if (hotjarId) {
      // Cargar el script de Hotjar
      const script = document.createElement('script');
      script.innerHTML = `
        (function(h,o,t,j,a,r){
          h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
          h._hjSettings={hjid:${hotjarId},hjsv:6};
          a=o.getElementsByTagName('head')[0];
          r=o.createElement('script');r.async=1;
          r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
          a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
      `;
      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
      };
    }
  }, [hotjarId]);

  // Rastrear cambios de página
  useEffect(() => {
    // Google Analytics
    if (googleAnalyticsId && window.gtag) {
      window.gtag('config', googleAnalyticsId, {
        page_path: location.pathname + location.search
      });
    }

    // Facebook Pixel
    if (facebookPixelId && window.fbq) {
      window.fbq('track', 'PageView');
    }
  }, [location, googleAnalyticsId, facebookPixelId]);

  return null; // Este componente no renderiza nada visible
};

// Declarar los tipos para window
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}

export default AnalyticsTracker;