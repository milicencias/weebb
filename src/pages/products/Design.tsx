import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../../components/product';
import { getProductsByCategory } from '../../data/products';
import '../../styles/Design.css';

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
}

const Design: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>('Adobe');

  const filteredProducts = getProductsByCategory(selectedCategory);

  return (
    <div className="bg-gray-50">
      <div className="shop-page-title category-page-title page-title bg-white border-b">
        <div className="page-title-inner flex-row medium-flex-wrap container mx-auto px-4 py-6">
          <div className="flex-col flex-grow medium-text-center">
            <div className="is-large">
              <nav className="text-sm breadcrumbs">
                <Link to="/" className="text-blue-600 hover:text-blue-800">Inicio</Link>
                <span className="mx-2 text-gray-500">/</span>
                <span className="text-gray-800">Diseño</span>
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
                        onClick={() => setSelectedCategory('Adobe')}
                        className="flex items-center justify-between text-blue-600 hover:text-blue-800"
                      >
                        Diseño
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/design" 
                            onClick={() => setSelectedCategory('Adobe')}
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
                        onClick={() => setSelectedCategory('Autodesk')}
                        className="flex items-center justify-between text-gray-600 hover:text-blue-600"
                      >
                        Ingeniería
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/engineering" 
                            onClick={() => setSelectedCategory('Autodesk')}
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
                        onClick={() => setSelectedCategory('Microsoft')}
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
              {filteredProducts.map((product) => (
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
                  reviews={product.reviews}
                  tags={product.tags}
                  alt={product.alt}
                  srcset={product.srcset}
                  sizes={product.sizes}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Design;
