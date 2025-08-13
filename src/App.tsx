import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { CartProvider } from './contexts/CartContext';
import { CompareProvider } from './contexts/CompareContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { ToastProvider } from './contexts/ToastContext';

// Layout and Common Components
import { Header as MainHeader, CategoryCarousel, MobileNavigation, Footer } from './components/layout';
import { SkeletonLoader, SEOMetaTags, PageLoader } from './components/common';
import AnalyticsTracker from './components/analytics/AnalyticsTracker';
import { ProductStructuredData, OrganizationStructuredData, WebsiteStructuredData } from './components/seo';
import { SkipToContent } from './components/accessibility';

// Lazy-loaded Product Pages
const MacOSPage = lazy(() => import('./pages/products/MacOS'));
const OfficePage = lazy(() => import('./pages/products/Office'));
const WindowsPage = lazy(() => import('./pages/products/Windows'));
const AdobePage = lazy(() => import('./pages/products/Adobe'));
const AutodeskPage = lazy(() => import('./pages/products/Autodesk'));
const AntivirusPage = lazy(() => import('./pages/products/Antivirus'));
const ProjectPage = lazy(() => import('./pages/products/Project'));
const VisioPage = lazy(() => import('./pages/products/Visio'));
const ServiciosPage = lazy(() => import('./pages/products/Servicios'));
const Engineering = lazy(() => import('./pages/products/Engineering'));
const DesignPage = lazy(() => import('./pages/products/Design'));

// Lazy-loaded User Pages
const MiCuenta = lazy(() => import('./pages/user/MiCuenta'));
const UserProfile = lazy(() => import('./pages/user/UserProfile'));

// Lazy-loaded Auth Pages
const Login = lazy(() => import('./pages/auth/Login'));

const HomePage: React.FC = () => {
  return (
    <>
      <SEOMetaTags 
        title="Tienda de Licencias Digitales | Software Original al Mejor Precio"
        description="Encuentra licencias originales de Windows, Office, Adobe y más software al mejor precio. Entrega inmediata y garantía de por vida."
        keywords="licencias digitales, software original, Windows, Office, Adobe, Autodesk"
        type="website"
      />
      <WebsiteStructuredData 
        searchAction={{
          target: "https://mislicencias.com/search?q={search_term_string}"
        }}
      />
      <OrganizationStructuredData 
        sameAs={[
          "https://www.facebook.com/mislicencias",
          "https://www.instagram.com/mislicencias",
          "https://twitter.com/mislicencias"
        ]}
        contactPoint={{
          telephone: "+56912345678",
          contactType: "customer service",
          email: "contacto@mislicencias.com",
          areaServed: "CL",
          availableLanguage: ["Spanish"]
        }}
      />
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          <div className="col group">
            <Link to="/category/design" className="block">
              <div className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-square">
                  <img 
                    src="https://res.cloudinary.com/dxs2fcnm2/image/upload/cat.reve_20240907_145022_0000-1000x1000.png_1_jf7cbe.jpg"
                    alt="Diseño"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h5 className="text-white text-lg font-bold uppercase text-center">Diseño</h5>
                </div>
              </div>
            </Link>
          </div>
          <div className="col group">
            <Link to="/category/engineering" className="block">
              <div className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-square">
                  <img 
                    src="https://revechl.cl/wp-content/uploads/2024/09/cat.reve_20240907_145022_0001-1000x1000.png.webp"
                    alt="Ingeniería"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h5 className="text-white text-lg font-bold uppercase text-center">Ingeniería</h5>
                </div>
              </div>
            </Link>
          </div>
          <div className="col group">
            <Link to="/category/office" className="block">
              <div className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-square">
                  <img 
                    src="https://revechl.cl/wp-content/uploads/2024/09/cat.reve_20240907_145022_0002-1000x1000.png.webp"
                    alt="Ofimática"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h5 className="text-white text-lg font-bold uppercase text-center">Ofimática</h5>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Sección OFFICE */}
        <div className="section-content relative mt-12">
          <div className="container section-title-container text-center mb-8">
            <h3 className="section-title section-title-bold-center">
              <span className="section-title-main text-2xl font-bold">OFFICE</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/licencia-microsoft-office-365-por-vida" data-discover="true">
                    <img 
                      src="https://res.cloudinary.com/dxs2fcnm2/image/upload/ChatGPT_Image_14_jun_2025_13_50_46_1_-_copia_1_kayebv.png" 
                      alt="Licencia Microsoft Office 365 De Por Vida" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/licencia-microsoft-office-365-por-vida" data-discover="true">
                      Licencia Microsoft Office 365 De Por Vida
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 12.990</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 4.330</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/licencia-microsoft-office-365-por-vida" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/microsoft-365-personal" data-discover="true">
                    <img 
                      src="https://res.cloudinary.com/dxs2fcnm2/image/upload/ChatGPT_Image_14_jun_2025_13_50_46_1_-_copia_i4iyec.png" 
                      alt="Microsoft 365 Personal – Suscripción Anual" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/microsoft-365-personal" data-discover="true">
                      Microsoft 365 Personal – Suscripción Anual
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 54.490</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 18.163</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/microsoft-365-personal" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/microsoft-365-familia" data-discover="true">
                    <img 
                      src="https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C12_izq6xk.png" 
                      alt="Microsoft 365 Familia – Suscripción Anual" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/microsoft-365-familia" data-discover="true">
                      Microsoft 365 Familia – Suscripción Anual
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 107.100</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 35.700</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/microsoft-365-familia" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/office-2024-professional-plus" data-discover="true">
                    <img 
                      src="https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C_kln9c5.png" 
                      alt="Office 2024 Professional Plus De Por Vida" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/office-2024-professional-plus" data-discover="true">
                      Office 2024 Professional Plus De Por Vida
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 16.950</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 5.650</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/office-2024-professional-plus" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección WINDOWS */}
        <div className="section-content relative mt-12">
          <div className="container section-title-container text-center mb-8">
            <h3 className="section-title section-title-bold-center">
              <span className="section-title-main text-2xl font-bold">WINDOWS</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/windows-11-professional-oem" data-discover="true">
                    <img 
                      src="https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FYidf8smjwzOeFd6daiEO.jpg?alt=media&token=eca93fc6-d293-4fa1-9b3f-f1279ca216a2" 
                      alt="Windows 11 Professional OEM" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/windows-11-professional-oem" data-discover="true">
                      Windows 11 Professional OEM
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 17.999</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 6.000</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/windows-11-professional-oem" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/windows-11-home-oem" data-discover="true">
                    <img 
                      src="https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2F0lTKb2Ihr6NyeCwPyaN6.jpg?alt=media&token=1755f739-dde8-499e-a218-50f4284c67c7" 
                      alt="OEM de Windows 11 Home" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/windows-11-home-oem" data-discover="true">
                      OEM de Windows 11 Home
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 16.999</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 5.666</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/windows-11-home-oem" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/windows-10-professional-oem" data-discover="true">
                    <img 
                      src="https://res.cloudinary.com/dxs2fcnm2/image/upload/descarga_2_rdkkpf.jpg" 
                      alt="OEM de Windows 10 Professional" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/windows-10-professional-oem" data-discover="true">
                      OEM de Windows 10 Professional
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 16.950</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 5.650</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/windows-10-professional-oem" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/windows-10-home-oem" data-discover="true">
                    <img 
                      src="https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FSocHkvOcQ2dK8dbZyoMB.jpg?alt=media&token=68c11095-abf5-4ee9-bfd1-da46abf90388" 
                      alt="OEM de Windows 10 Home" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/windows-10-home-oem" data-discover="true">
                      OEM de Windows 10 Home
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 10.499</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 3.500</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/windows-10-home-oem" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección ADOBE */}
        <div className="section-content relative mt-12">
          <div className="container section-title-container text-center mb-8">
            <h3 className="section-title section-title-bold-center">
              <span className="section-title-main text-2xl font-bold">ADOBE</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/adobe-photoshop-2025" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184" 
                      alt="Adobe Photoshop 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/adobe-photoshop-2025" data-discover="true">
                      Adobe Photoshop 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 21.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 7.33</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/adobe-photoshop-2025" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/adobe-illustrator-2025-v29-5-0-137" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737" 
                      alt="Adobe Illustrator 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/adobe-illustrator-2025-v29-5-0-137" data-discover="true">
                      Adobe Illustrator 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 25.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 8.66</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/adobe-illustrator-2025-v29-5-0-137" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/adobe-acrobat-pro-pdf-software-mac-os-windows" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985" 
                      alt="Acrobat Pro PDF - Mac OS, Windows" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/adobe-acrobat-pro-pdf-software-mac-os-windows" data-discover="true">
                      Acrobat Pro PDF - Mac OS, Windows
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 39.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 13.33</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/adobe-acrobat-pro-pdf-software-mac-os-windows" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/adobe-premiere-pro-2025-v25-2-3-004" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692" 
                      alt="Adobe Premiere Pro 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/adobe-premiere-pro-2025-v25-2-3-004" data-discover="true">
                      Adobe Premiere Pro 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 39.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 13.33</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/adobe-premiere-pro-2025-v25-2-3-004" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sección AUTODESK */}
        <div className="section-content relative mt-12">
          <div className="container section-title-container text-center mb-8">
            <h3 className="section-title section-title-bold-center">
              <span className="section-title-main text-2xl font-bold">AUTODESK</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/autodesk-autocad-lt-2025" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655" 
                      alt="Autodesk AutoCAD LT 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/autodesk-autocad-lt-2025" data-discover="true">
                      Autodesk AutoCAD LT 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 24.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 8.33</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/autodesk-autocad-lt-2025" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/autodesk-revit-2025" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089" 
                      alt="Autodesk Revit 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/autodesk-revit-2025" data-discover="true">
                      Autodesk Revit 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 39.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 13.33</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/autodesk-revit-2025" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/autodesk-civil-3d-2025" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949" 
                      alt="Autodesk Civil 3D 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/autodesk-civil-3d-2025" data-discover="true">
                      Autodesk Civil 3D 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 29.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 10.00</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/autodesk-civil-3d-2025" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>

            <div className="wd-product wd-hover-fw-button wd-hover-with-fade product-grid-item mb-4 w-64">
              <div className="relative group">
                <div className="relative">
                  <a href="/products/autodesk-inventor-professional-2025" data-discover="true">
                    <img 
                      src="https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179" 
                      alt="Autodesk Inventor Professional 2025" 
                      className="w-full h-64 object-contain transform transition-transform duration-300 group-hover:scale-105" 
                      loading="lazy"
                    />
                  </a>
                  <div className="absolute bottom-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="mt-1">
                      <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full">
                        Añadir al carrito
                      </button>
                    </div>
                  </div>
                </div>
                <div className="product-element-bottom">
                  <h3 className="product-title text-2xl font-bold">
                    <a href="/products/autodesk-inventor-professional-2025" data-discover="true">
                      Autodesk Inventor Professional 2025
                    </a>
                  </h3>
                  <div className="price-container">
                    <span className="current-price">$ 49.99</span>
                    <div className="mt-0.5">
                      <span className="text-gray-600 text-sm">3 cuotas de</span>
                      <span className="text-blue-600 font-semibold ml-1">$ 16.66</span>
                    </div>
                    <span className="text-gray-500 text-xs">IVA incluido</span>
                  </div>
                  <div className="mt-1">
                    <a href="/products/autodesk-inventor-professional-2025" data-discover="true"></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <CompareProvider>
            <NotificationProvider>
              <ToastProvider>
                <Router>
                <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
                  <SkipToContent />
                  <div className="fixed w-full top-0 z-50">
                    <MainHeader />
                      <CategoryCarousel />
                    </div>
                    <div className="pt-[140px]" id="main-content" tabIndex={-1}> {/* Ajustado para el nuevo tamaño del banner */}
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route path="/" element={<HomePage />} />
                          <Route path="/category/design" element={<DesignPage />} />
                          <Route path="/category/macos" element={<MacOSPage />} />
                          <Route path="/category/office" element={<OfficePage />} />
                          <Route path="/category/windows" element={<WindowsPage />} />
                          <Route path="/category/adobe" element={<AdobePage />} />
                          <Route path="/category/autodesk" element={<AutodeskPage />} />
                          <Route path="/category/antivirus" element={<AntivirusPage />} />
                          <Route path="/category/project" element={<ProjectPage />} />
                          <Route path="/category/visio" element={<VisioPage />} />
                          <Route path="/category/servicios" element={<ServiciosPage />} />
                          <Route path="/category/engineering" element={<Engineering />} />
                          <Route path="/mi-cuenta" element={<MiCuenta />} />
                          <Route path="/perfil" element={<UserProfile />} />
                          <Route path="/login" element={<Login />} />
                        </Routes>
                      </Suspense>          <Footer />
        </div>
      </div>
        <button 
          className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20BD5A] text-white text-sm font-medium rounded-full py-2 px-4 shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 z-50" 
          aria-label="Contactar por WhatsApp"
          onClick={() => window.open('https://wa.me/56912345678?text=¿Cómo%20te%20puedo%20ayudar?', '_blank')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white" className="mr-2">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"></path>
          </svg>
          <span>¿Cómo te puedo ayudar?</span>
        </button>
        <MobileNavigation 
          categories={[
            { 
              id: 'office', 
              name: 'Office',
              subcategories: [
                { id: 'microsoft-365', name: 'Microsoft 365' },
                { id: 'office-2024', name: 'Office 2024' },
                { id: 'project', name: 'Project' },
                { id: 'visio', name: 'Visio' }
              ]
            },
            { 
              id: 'windows', 
              name: 'Windows',
              subcategories: [
                { id: 'windows-11', name: 'Windows 11' },
                { id: 'windows-10', name: 'Windows 10' }
              ]
            },
            { 
              id: 'adobe', 
              name: 'Adobe',
              subcategories: [
                { id: 'photoshop', name: 'Photoshop' },
                { id: 'illustrator', name: 'Illustrator' },
                { id: 'acrobat', name: 'Acrobat' }
              ]
            },
            { 
              id: 'autodesk', 
              name: 'Autodesk',
              subcategories: [
                { id: 'autocad', name: 'AutoCAD' },
                { id: '3ds-max', name: '3ds Max' },
                { id: 'revit', name: 'Revit' }
              ]
            },
            { 
              id: 'antivirus', 
              name: 'Antivirus',
              subcategories: [
                { id: 'norton', name: 'Norton' },
                { id: 'kaspersky', name: 'Kaspersky' },
                { id: 'mcafee', name: 'McAfee' }
              ]
            }
          ]}
        />
                </Router>
              </ToastProvider>
            </NotificationProvider>
          </CompareProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;