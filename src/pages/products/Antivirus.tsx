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

const Antivirus: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: '8875',
      title: 'McAfee Internet Security',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2020/11/McAfee-Internet-Security.webp',
      price: 15990,
      priceRange: { min: 15990, max: 18990 },
      slug: 'mcafee-internet-security',
      isVariable: true,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'android', 'seguridad-personal', 'windows'],
      alt: 'McAfee Internet Security',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2020/11/McAfee-Internet-Security-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2020/11/McAfee-Internet-Security-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2020/11/McAfee-Internet-Security-1024x1024.webp 1024w'
    },
    {
      id: '43372',
      title: 'Norton 360 Premium',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2023/06/Norton-360-Premium.webp',
      price: 21490,
      originalPrice: 75000,
      slug: 'norton-360-premium',
      isVariable: true,
      badge: '⏱️¡OFERTA! -71%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'macos', 'seguridad-personal', 'windows'],
      alt: 'Norton 360 Premium',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2023/06/Norton-360-Premium-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2023/06/Norton-360-Premium-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2023/06/Norton-360-Premium-1024x1024.webp 1024w'
    },
    {
      id: '61972',
      title: 'ESET Home Security Premium',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Premium.webp',
      price: 45490,
      priceRange: { min: 45490, max: 67490 },
      slug: 'eset-home-security-premium',
      isVariable: true,
      badge: '⏱️¡OFERTA! -60%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'macos', 'seguridad-personal', 'windows'],
      alt: 'ESET Home Security Premium',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Premium-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Premium-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Premium-1024x1024.webp 1024w'
    },
    {
      id: '61951',
      title: 'ESET Home Security Essential',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Essential.webp',
      price: 38990,
      priceRange: { min: 38990, max: 65990 },
      slug: 'eset-home-security-essential',
      isVariable: true,
      badge: '⏱️¡OFERTA! -50%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'macos', 'seguridad-personal', 'windows'],
      alt: 'ESET Home Security Essential',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Essential-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Essential-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2024/03/ESET-Home-Security-Essential-1024x1024.webp 1024w'
    },
    {
      id: '29181',
      title: 'Panda Dome Essential',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2022/10/Panda-Dome-Essential.webp',
      price: 9990,
      originalPrice: 11999,
      slug: 'panda-dome-essential',
      isVariable: true,
      badge: '⏱️¡OFERTA! -17%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'macos', 'seguridad-personal', 'windows'],
      alt: 'Panda Dome Essential',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2022/10/Panda-Dome-Essential-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2022/10/Panda-Dome-Essential-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2022/10/Panda-Dome-Essential-1024x1024.webp 1024w'
    },
    {
      id: '43231',
      title: 'Norton Antivirus Plus',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2023/06/Norton-Antivirus-Plus-1.webp',
      price: 9800,
      originalPrice: 20000,
      slug: 'norton-antivirus-plus',
      isVariable: true,
      badge: '⏱️¡OFERTA! -51%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'macos', 'seguridad-personal', 'windows'],
      alt: 'Norton Antivirus Plus',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2023/06/Norton-Antivirus-Plus-1-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2023/06/Norton-Antivirus-Plus-1-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2023/06/Norton-Antivirus-Plus-1-1024x1024.webp 1024w'
    },
    {
      id: '9625',
      title: 'Bitdefender Total Security',
      category: 'Antivirus',
      imageUrl: 'https://expresskeys.cl/wp-content/uploads/2020/12/bitdefender.jpg',
      price: 24990,
      priceRange: { min: 24990, max: 39990 },
      slug: 'bitdefender-total-security',
      isVariable: true,
      badge: '⏱️¡OFERTA! -64%',
      reviews: {
        average: 5,
        count: 1
      },
      tags: ['antivirus', 'mac', 'windows', 'android', 'ios', 'vpn'],
      alt: 'Bitdefender Total Security',
      srcset: 'https://expresskeys.cl/wp-content/uploads/2020/12/bitdefender-600x600.jpg 600w, https://expresskeys.cl/wp-content/uploads/2020/12/bitdefender-300x300.jpg 300w, https://expresskeys.cl/wp-content/uploads/2020/12/bitdefender-1024x1024.jpg 1024w'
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
                <span className="text-gray-800">Antivirus</span>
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
                  <ProductCard                    key={product.id}
                    {...product}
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

export default Antivirus;