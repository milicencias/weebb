import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../../components/product';

interface Product {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  price: number;
  priceRange?: { min: number; max: number };
  slug: string;
  isVariable?: boolean;
  reviews?: {
    average: number;
    count: number;
  };
  tags?: string[];
  alt?: string;
  srcset?: string;
  sizes?: string;
  originalPrice?: number;
  badge?: string;
}

const Autodesk: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: '2560',
      title: 'Autodesk AutoCAD Design Suite Premium',
      category: 'Autodesk',
      imageUrl: 'http://imgfz.com/i/lT9VYeD.jpeg',
      price: 12990,
      slug: 'autodesk-autocad-design-suite-premium',
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      }
    },
    {
      id: '7722552787062',
      title: 'Autodesk 3DS MAX 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758',
      price: 19.99,
      originalPrice: 79.99,
      slug: 'autodesk-3ds-max-2025',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk 3DS MAX 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2FtFdmFxNhpMK7wM2ffG0l.webp?v=1745747758 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: '7722987946102',
      title: 'Autodesk AutoCAD 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849',
      price: 25.99,
      originalPrice: 99.99,
      slug: 'autodesk-autocad-2025',
      isVariable: false,
      badge: 'Agotado',
      alt: 'Autodesk AutoCAD 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2Fri9IF4OtRTJ4AyjUyCoD.webp?v=1745842849 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
   {
      id: '7723628396662',
      title: 'Autodesk AutoCAD LT 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655',
      price: 24.99,
      originalPrice: 89.99,
      slug: 'autodesk-autocad-lt-2025',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk AutoCAD LT 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2FyjA4n0WY1a0kzy7AyPtr.webp?v=1745916655 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: '7722553245814',
      title: 'Autodesk AutoCAD Mechanical 2026',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768',
      price: 19.99,
      originalPrice: 79.99,
      slug: 'autodesk-autocad-mechanical-2026',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk AutoCAD Mechanical 2026',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/FFFF.png?v=1746184768 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: '7723629707382',
      title: 'Autodesk Civil 3D 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949',
      price: 29.99,
      originalPrice: 99.99,
      slug: 'autodesk-civil-3d-2025',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk Civil 3D 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2FM8OfLu7zVVxW47hBqFxU.webp?v=1745916949 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: '7722549149814',
      title: 'Autodesk Inventor Professional 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179',
      price: 49.99,
      originalPrice: 149.99,
      slug: 'autodesk-inventor-professional-2025',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk Inventor Professional 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2F7VpTJGKqzxypZFCxl42g_gallery_0.webp?v=1745746179 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: '7723630755958',
      title: 'Autodesk Revit 2025',
      category: 'Autodesk',
      imageUrl: 'https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089',
      price: 39.99,
      originalPrice: 129.99,
      slug: 'autodesk-revit-2025',
      isVariable: false,
      badge: 'Venta',
      alt: 'Autodesk Revit 2025',
      srcset: 'https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/products_2F61NYVa3RY2CqYx6iTtSg.webp?v=1745917089 750w',
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    }
  ]);

  return (
    <div className="bg-gray-50">
      <div className="shop-page-title category-page-title page-title bg-white border-b">
        <div className="page-title-inner flex-row medium-flex-wrap container mx-auto px-2 py-2">
          <div className="flex-col flex-grow medium-text-center">
            <div className="is-large">
              <nav className="text-sm breadcrumbs">
                <Link to="/" className="text-blue-600 hover:text-blue-800">Inicio</Link>
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-800">Autodesk</span>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-2 py-2">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-60 hidden lg:block">
            <div className="sticky top-[100px]">
              <div className="bg-white p-4 rounded-lg shadow w-60 h-52">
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
                        className="flex items-center justify-between text-blue-600 hover:text-blue-800"
                      >
                        Ingeniería
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/engineering"
                            className="text-blue-600 hover:text-blue-800"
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
                        <li><Link to="/office/office-2024-professional-plus" className="text-gray-600 hover:text-blue-600">Office 2024 Professional Plus</Link></li>
                        <li><Link to="/office/licencia-microsoft-365" className="text-gray-600 hover:text-blue-600">Licencia Microsoft Office 365</Link></li>
                        <li><Link to="/office/microsoft-365-personal" className="text-gray-600 hover:text-blue-600">Microsoft 365 Personal</Link></li>
                        <li><Link to="/office/microsoft-365-familia" className="text-gray-600 hover:text-blue-600">Microsoft 365 Familia</Link></li>
                        <li><Link to="/office/visio-2024-professional" className="text-gray-600 hover:text-blue-600">Visio 2024 Professional</Link></li>
                        <li><Link to="/office/project-2024-professional" className="text-gray-600 hover:text-blue-600">Project 2024 Professional</Link></li>
                        <li><Link to="/office/office-2021-professional-plus" className="text-gray-600 hover:text-blue-600">Office 2021 Professional Plus</Link></li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 ? (
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 text-center py-4">
                  <p className="text-gray-500">No se encontraron productos.</p>
                </div>
              ) : (
                products.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Autodesk;