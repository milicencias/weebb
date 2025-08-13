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
  reviews?: {
    average: number;
    count: number;
  };
  onSale?: boolean;
  tags?: string[];
  isFeatured?: boolean;
  alt?: string;
  srcset?: string;
  sizes?: string;
  sku?: string;
  badge?: string;
}

const Windows: React.FC = () => {
   const [products] = useState<Product[]>([
    {
      id: "77777",
      title: "Windows 11 Professional OEM",
      category: "windows",
      imageUrl: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FYidf8smjwzOeFd6daiEO.jpg?alt=media&token=eca93fc6-d293-4fa1-9b3f-f1279ca216a2",
      price: 17999,
      originalPrice: 17999,
      slug: "windows-11-professional-oem",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "windows", "windows-11", "sistema-operativo", "64-bit"],
      alt: "Windows 11 Professional OEM",
      badge: "Exclusivo",
      srcset: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FYidf8smjwzOeFd6daiEO.jpg?alt=media&token=eca93fc6-d293-4fa1-9b3f-f1279ca216a2 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "WIN11P64"
    },
    {
      id: "76666",
      title: "OEM de Windows 11 Home",
      category: "windows",
      imageUrl: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2F0lTKb2Ihr6NyeCwPyaN6.jpg?alt=media&token=1755f739-dde8-499e-a218-50f4284c67c7",
      price: 16999,
      originalPrice: 16999,
      slug: "windows-11-home-oem",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "windows", "windows-11", "sistema-operativo"],
      alt: "OEM de Windows 11 Home",
      badge: "Exclusivo",
      srcset: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2F0lTKb2Ihr6NyeCwPyaN6.jpg?alt=media&token=1755f739-dde8-499e-a218-50f4284c67c7 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "WIN11H"
    },
    {
      id: "75555",
      title: "OEM de Windows 10 Professional",
      category: "windows",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/descarga_2_rdkkpf.jpg",
      price: 16950,
      originalPrice: 44990,
      slug: "windows-10-professional-oem",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "windows", "windows-10", "sistema-operativo"],
      alt: "OEM de Windows 10 Professional",
      badge: "Exclusivo",
      srcset: "https://res.cloudinary.com/dxs2fcnm2/image/upload/descarga_2_rdkkpf.jpg",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "WIN10P"
    },
    {
      id: "74351",
      title: "OEM de Windows 10 Home",
      category: "windows",
      imageUrl: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FSocHkvOcQ2dK8dbZyoMB.jpg?alt=media&token=68c11095-abf5-4ee9-bfd1-da46abf90388",
      price: 10499,
      originalPrice: 104990,
      slug: "windows-10-home-oem",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "windows", "windows-10", "sistema-operativo"],
      alt: "OEM de Windows 10 Home",
      badge: "Exclusivo",
      srcset: "https://firebasestorage.googleapis.com/v0/b/keycense.appspot.com/o/products%2FSocHkvOcQ2dK8dbZyoMB.jpg?alt=media&token=68c11095-abf5-4ee9-bfd1-da46abf90388 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "WIN10H"
    }
  ]);

  return (
    <div className="bg-gray-50">
      <div className="shop-page-title category-page-title page-title bg-white border-b">
        <div className="page-title-inner flex-row medium-flex-wrap container mx-auto px-4 py-6">
          <div className="flex-col flex-grow medium-text-center">
            <div className="is-large">
              <nav className="text-sm breadcrumbs">
                <Link to="/" className="text-blue-600 hover:text-blue-800">Inicio</Link>
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-800">Windows</span>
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
                        <li><Link to="/office" className="text-gray-600 hover:text-blue-600">Microsoft Office</Link></li>
                        <li><Link to="/project" className="text-gray-600 hover:text-blue-600">Microsoft Project</Link></li>
                        <li><Link to="/visio" className="text-gray-600 hover:text-blue-600">Microsoft Visio</Link></li>
                      </ul>
                    </li>
                    <li className="relative group">
                      <span className="flex items-center justify-between text-gray-600 cursor-default">
                        Compatibilidad
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </span>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li><Link to="/windows" className="text-blue-600 hover:text-blue-800">Windows</Link></li>
                        <li><Link to="/macos" className="text-gray-600 hover:text-blue-600">MacOS</Link></li>
                      </ul>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Windows;