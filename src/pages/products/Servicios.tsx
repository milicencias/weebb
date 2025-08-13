import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../../components/product';

interface Product {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  priceRange?: { min: number; max: number };
  slug: string;
  isVariable?: boolean;
  badge?: string;
  reviews?: {
    average: number;
    count: number;
  };
  tags?: string[];
  alt?: string;
  srcset?: string;
  sizes?: string;
}

const ServiciosPage: React.FC = () => {
  const [products] = useState<Product[]>(
    [
      {
        id: '492',
        title: 'Cursos de programas Adobe',
        category: 'Adobe',
        imageUrl: 'https://revechl.cl/wp-content/uploads/2023/05/SUITEADOBE.png.webp',
        price: 8550,
        priceRange: { min: 8550, max: 33160 },
        slug: 'cursos-adobe',
        isVariable: true,
        reviews: {
          average: 0,
          count: 0
        },
        tags: ['adobe', 'cursos', 'diseño'],
        alt: 'Cursos Adobe',
        srcset: 'https://revechl.cl/wp-content/uploads/2023/05/SUITEADOBE-1000x1000.png.webp 1000w, https://revechl.cl/wp-content/uploads/2023/05/SUITEADOBE-300x300.png.webp 300w, https://revechl.cl/wp-content/uploads/2023/05/SUITEADOBE-1024x1024.png.webp 1024w'
      },
      {
        id: '16',
        title: 'Cursos Excel',
        category: 'Ofimática',
        imageUrl: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-2.png.webp',
        price: 11760,
        priceRange: { min: 11760, max: 21390 },
        slug: 'curso-excel',
        isVariable: true,
        reviews: {
          average: 0,
          count: 0
        },
        tags: ['office', 'excel', 'cursos', 'ofimatica'],
        alt: 'excel',
        srcset: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-2-1000x1000.png.webp 1000w, https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-2-300x300.png.webp 300w, https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-2-1024x1024.png.webp 1024w'
      },
      {
        id: '62',
        title: 'Cursos Word',
        category: 'Ofimática',
        imageUrl: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD.png.webp',
        price: 11760,
        priceRange: { min: 11760, max: 21390 },
        slug: 'curso-word',
        isVariable: true,
        reviews: {
          average: 0,
          count: 0
        },
        tags: ['office', 'word', 'cursos', 'ofimatica', 'mac', 'windows'],
        alt: 'CURSO WORD',
        srcset: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-1000x1000.png.webp 1000w, https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-300x300.png.webp 300w, https://revechl.cl/wp-content/uploads/2023/01/CURSOWORD-1024x1024.png.webp 1024w'
      },
      {
        id: '55',
        title: 'Cursos PowerPoint',
        category: 'Ofimática',
        imageUrl: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOPPT.png.webp',
        price: 11760,
        priceRange: { min: 11760, max: 21390 },
        slug: 'curso-powerpoint',
        isVariable: true,
        reviews: {
          average: 0,
          count: 0
        },
        tags: ['office', 'powerpoint', 'cursos', 'ofimatica', 'mac', 'windows'],
        alt: 'CURSO POWERPOINT',
        srcset: 'https://revechl.cl/wp-content/uploads/2023/01/CURSOPPT-1000x1000.png.webp 1000w, https://revechl.cl/wp-content/uploads/2023/01/CURSOPPT-300x300.png.webp 300w, https://revechl.cl/wp-content/uploads/2023/01/CURSOPPT-1024x1024.png.webp 1024w'
      },
      {
        id: '2521',
        title: 'Licencia Office 365 1 Año + Cursos Básico a Avanzado',
        category: 'Microsoft Office 365',
        imageUrl: 'https://revechl.cl/wp-content/uploads/2025/01/presentacionweb.productos-1.png',
        price: 21950,
        slug: 'office-365-1-year-cursos',
        isVariable: true,
        reviews: {
          average: 0,
          count: 0
        },
        tags: ['office', 'microsoft-365', 'cursos', 'windows', 'mac', 'android', 'ipad'],
        alt: 'microsoft 365 + cursos',
        srcset: 'https://revechl.cl/wp-content/uploads/2025/01/presentacionweb.productos-1-1000x1000.png 1000w, https://revechl.cl/wp-content/uploads/2025/01/presentacionweb.productos-1-300x300.png 300w, https://revechl.cl/wp-content/uploads/2025/01/presentacionweb.productos-1-1024x1024.png 1024w'
      }
    ]
  );

  return (
    <div className="bg-gray-50">
      <div className="shop-page-title category-page-title page-title bg-white border-b">
        <div className="page-title-inner flex-row medium-flex-wrap container mx-auto px-4 py-6">
          <div className="flex-col flex-grow medium-text-center">
            <div className="is-large">
              <nav className="text-sm breadcrumbs">
                <Link to="/" className="text-blue-600 hover:text-blue-800">Inicio</Link>
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-800">Servicios</span>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-1/4 hidden lg:block">
            <div className="sticky top-[100px]">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Categorías</h3>
                <div className="h-0.5 bg-gray-200 mb-4"></div>
                <nav className="category-menu">
                  <ul className="space-y-2">
                    <li className="relative group">
                      <Link 
                        to="/design"
                        className="flex items-center justify-between text-gray-600 hover:text-blue-600"
                      >
                        Diseño
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/design"
                            className="text-gray-600 hover:text-blue-600"
                          >
                            Adobe
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="relative group">
                      <Link 
                        to="/engineering"
                        className="flex items-center justify-between text-gray-600 hover:text-blue-600"
                      >
                        Ingeniería
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/engineering"
                            className="text-gray-600 hover:text-blue-600"
                          >
                            Autodesk
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="relative group">
                      <Link 
                        to="/office"
                        className="flex items-center justify-between text-gray-600 hover:text-blue-600"
                      >
                        Ofimática
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li><Link to="/ofimatica/microsoft-office-365" className="text-gray-600 hover:text-blue-600">Microsoft Office 365</Link></li>
                      </ul>
                    </li>
                    <li className="relative group">
                      <span className="flex items-center justify-between text-gray-600 cursor-default">
                        Compatibilidad
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </span>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li><Link to="/tag/windows" className="text-gray-600 hover:text-blue-600">Windows</Link></li>
                        <li><Link to="/tag/mac" className="text-gray-600 hover:text-blue-600">MacOS</Link></li>
                        <li><Link to="/tag/android" className="text-gray-600 hover:text-blue-600">Android</Link></li>
                        <li><Link to="/tag/ipad" className="text-gray-600 hover:text-blue-600">iPad</Link></li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-10">
                  <h2 className="text-xl font-semibold mb-4">No hay productos disponibles</h2>
                  <p className="text-gray-600">Actualmente no hay productos en esta categoría. Por favor, vuelve más tarde.</p>
                </div>
              ) : (
                products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    title={product.title}
                    category={product.category}
                    imageUrl={product.imageUrl}
                    price={product.price}
                    priceRange={product.priceRange}
                    slug={product.slug}
                    isVariable={product.isVariable}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiciosPage;