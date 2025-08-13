import React, { useState, useEffect } from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);

  // Animación de entrada cuando el footer entra en viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const footerElement = document.querySelector('#footer');
    if (footerElement) {
      observer.observe(footerElement);
    }

    return () => observer.disconnect();
  }, []);

  const companyInfo = {
    name: "mislicencias.cl",
    description: "Tu tienda de confianza para licencias de software originales",
    founded: "2020",
    customers: "50,000+"
  };

  const legalLinks = [
    {
      href: "https://mislicencias.cl/terminos-y-condiciones/",
      text: "Términos y condiciones",
      icon: "📋"
    },
    {
      href: "https://mislicencias.cl/politicas-de-privacidad/",
      text: "Políticas de privacidad",
      icon: "🔒"
    },
    {
      href: "https://mislicencias.cl/politicas-de-reembolso/",
      text: "Políticas de reembolso",
      icon: "💰"
    },
    {
      href: "/preguntas-frecuentes",
      text: "Preguntas frecuentes",
      icon: "❓"
    }
  ];

  const quickLinks = [
    { href: "/category/windows", text: "Windows", icon: "🪟" },
    { href: "/category/office", text: "Microsoft Office", icon: "📊" },
    { href: "/category/adobe", text: "Adobe Creative", icon: "🎨" },
    { href: "/category/antivirus", text: "Antivirus", icon: "🛡️" },
    { href: "/soporte", text: "Soporte técnico", icon: "🔧" },
    { href: "/como-comprar", text: "Cómo comprar", icon: "🛒" }
  ];

  const paymentMethods = [
    { name: "Visa", logo: "💳", color: "from-blue-600 to-blue-700" },
    { name: "Mastercard", logo: "💰", color: "from-red-500 to-red-600" },
    { name: "PayPal", logo: "💸", color: "from-blue-500 to-blue-600" },
    { name: "WebPay", logo: "💻", color: "from-green-500 to-green-600" },
    { name: "Transferencia", logo: "🏦", color: "from-purple-500 to-purple-600" },
    { name: "Crypto", logo: "₿", color: "from-orange-500 to-orange-600" }
  ];

  const socialLinks = [
    { 
      name: "Facebook", 
      href: "https://facebook.com/mislicencias", 
      icon: "📘",
      color: "hover:bg-blue-600"
    },
    { 
      name: "Instagram", 
      href: "https://instagram.com/mislicencias", 
      icon: "📷",
      color: "hover:bg-pink-600"
    },
    { 
      name: "Twitter", 
      href: "https://twitter.com/mislicencias", 
      icon: "🐦",
      color: "hover:bg-sky-500"
    },
    { 
      name: "YouTube", 
      href: "https://youtube.com/mislicencias", 
      icon: "📺",
      color: "hover:bg-red-600"
    },
    { 
      name: "WhatsApp", 
      href: "https://wa.me/56912345678", 
      icon: "💬",
      color: "hover:bg-green-600"
    }
  ];

  const trustBadges = [
    { text: "Sitio seguro", icon: "🔒" },
    { text: "SSL certificado", icon: "✅" },
    { text: "Pagos protegidos", icon: "🛡️" },
    { text: "Garantía 30 días", icon: "⏰" }
  ];

  return (
    <footer 
      id="footer"
      className={`relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white py-16 mt-16 overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`} 
      role="contentinfo"
    >
      {/* Fondo animado */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 animate-pulse"></div>
      
      {/* Partículas decorativas */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-20 right-20 w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-1/4 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></div>
        <div className="absolute bottom-10 right-1/3 w-1 h-1 bg-pink-400 rounded-full animate-ping"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Sección principal */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Información de la empresa */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🔑</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {companyInfo.name}
                  </h3>
                  <p className="text-sm text-gray-300">Desde {companyInfo.founded}</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed">
                {companyInfo.description}. Más de {companyInfo.customers} clientes confían en nosotros para obtener software original y soporte técnico especializado.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-blue-400">{companyInfo.customers}</div>
                  <div className="text-xs text-gray-400">Clientes satisfechos</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-3 text-center">
                  <div className="text-2xl font-bold text-green-400">24/7</div>
                  <div className="text-xs text-gray-400">Soporte técnico</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enlaces rápidos */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-300 border-b border-blue-500/30 pb-2">
              Enlaces Rápidos
            </h4>
            <nav aria-label="Enlaces rápidos">
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="flex items-center space-x-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 group"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-200">
                        {link.icon}
                      </span>
                      <span className="text-sm">{link.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          {/* Información Legal */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-blue-300 border-b border-blue-500/30 pb-2">
              Legal
            </h4>
            <nav aria-label="Enlaces legales">
              <ul className="space-y-2">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="flex items-center space-x-2 text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-200 group"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="group-hover:scale-110 transition-transform duration-200">
                        {link.icon}
                      </span>
                      <span className="text-sm">{link.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contacto y Redes Sociales */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-blue-300 border-b border-blue-500/30 pb-2">
                Contacto
              </h4>
              <address className="not-italic space-y-3">
                <div className="flex items-center space-x-3 group">
                  <span className="text-blue-400 group-hover:scale-110 transition-transform duration-200">📧</span>
                  <a 
                    href="mailto:contacto@mislicencias.cl" 
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    contacto@mislicencias.cl
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400">⏰</span>
                  <span className="text-gray-300 text-sm">Lun-Vie: 9:00 - 18:00</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-blue-400">🌍</span>
                  <span className="text-gray-300 text-sm">Chile</span>
                </div>
              </address>
            </div>
            
            {/* Redes Sociales */}
            <div className="space-y-3">
              <h5 className="text-sm font-semibold text-gray-300">Síguenos</h5>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social, index) => (
                  <a 
                    key={index}
                    href={social.href} 
                    className={`bg-white/10 backdrop-blur-sm p-2 rounded-lg ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg group`}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="group-hover:scale-110 transition-transform duration-200 block">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Métodos de Pago */}
        <div className="border-t border-gray-700/50 pt-8 mb-8">
          <div className="text-center space-y-4">
            <h4 className="text-lg font-semibold text-blue-300">Métodos de Pago Seguros</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {paymentMethods.map((method, index) => (
                <div 
                  key={index}
                  className={`bg-gradient-to-r ${method.color} p-3 rounded-xl hover:scale-105 transition-all duration-300 hover:shadow-lg group cursor-pointer`}
                  title={method.name}
                >
                  <span className="text-white text-xl group-hover:scale-110 transition-transform duration-200 block">
                    {method.logo}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400">
              Todos los pagos están protegidos con encriptación SSL de 256 bits
            </p>
          </div>
        </div>

        {/* Badges de confianza y Copyright */}
        <div className="border-t border-gray-700/50 pt-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-6">
              <p className="text-sm text-gray-400">
                © {currentYear} {companyInfo.name} - Todos los derechos reservados
              </p>
              <div className="flex items-center space-x-4">
                {trustBadges.map((badge, index) => (
                  <div key={index} className="flex items-center space-x-1 text-xs text-gray-400">
                    <span>{badge.icon}</span>
                    <span>{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-xs text-gray-500">
              <span>Hecho con</span>
              <span className="text-red-400 animate-pulse">❤️</span>
              <span>en Chile</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;