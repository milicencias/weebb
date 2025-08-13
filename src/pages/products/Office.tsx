import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../../components/product';

interface Product {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  price: number;
  regularPrice?: number;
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
}

const Office: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: "75555",
      title: "Office 2024 Professional Plus\nDe Por Vida",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C_kln9c5.png",
      price: 16950,
      regularPrice: 44990,
      slug: "office-2024-professional-plus",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      onSale: true,
      isFeatured: true,
      tags: ["microsoft", "microsoft-office", "office", "ofimatica", "windows"]
    },
    {
      id: "2256",
      title: "Licencia Microsoft Office 365\nDe Por Vida",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/ChatGPT_Image_14_jun_2025_13_50_46_1_-_copia_1_kayebv.png",
      price: 12990,
      slug: "licencia-microsoft-365",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "microsoft-365", "microsoft-office", "office", "ofimatica", "windows"]
    },
    {
      id: "19281",
      title: "Microsoft 365 Personal – Suscripción Anual",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/ChatGPT_Image_14_jun_2025_13_50_46_1_-_copia_i4iyec.png",
      price: 54490,
      regularPrice: 84990,
      slug: "microsoft-365-personal",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      onSale: true,
      isFeatured: true,
      tags: ["mac", "macos", "microsoft", "microsoft-365", "microsoft-office", "office", "ofimatica", "windows"],
      alt: "Microsoft 365 Personal",
      srcset: "https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-1024x1024.webp 1024w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-150x150.webp 150w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-768x768.webp 768w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-1200x1200.webp 1200w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot-64x64.webp 64w, https://expresskeys.cl/wp-content/uploads/2022/02/Microsoft-365-Personal-without-Copilot.webp 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "EKAQI13"
    },
    {
      id: "EK48Z29",
      title: "Microsoft 365 Familia – Suscripción Anual",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C12_izq6xk.png",
      price: 107100,
      slug: "microsoft-365-familia",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["mac", "macos", "microsoft", "microsoft-365", "microsoft-office", "office", "ofimatica", "windows"]
    },
    {
      id: "74349",
      title: "Visio 2024 Professional",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C_pnbqsz.png",
      price: 49990,
      slug: "visio-2024-professional",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "microsoft-office", "ofimatica", "visio", "windows"],
      alt: "Visio 2024 Professional",
      srcset: "https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-1024x1024.webp 1024w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-150x150.webp 150w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-768x768.webp 768w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional-1200x1200.webp 1200w, https://expresskeys.cl/wp-content/uploads/2024/10/Visio-2024-Professional.webp 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "EKL99IH"
    },
    {
      id: "74348",
      title: "Project 2024 Professional",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/PROYECT_wfjtfc.png",
      price: 49990,
      regularPrice: 84000,
      slug: "project-2024-professional",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      onSale: true,
      tags: ["microsoft", "microsoft-office", "ofimatica", "project", "windows"],
      alt: "Project 2024 Professional",
      srcset: "https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-600x600.webp 600w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-300x300.webp 300w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-1024x1024.webp 1024w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-150x150.webp 150w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-768x768.webp 768w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional-1200x1200.webp 1200w, https://expresskeys.cl/wp-content/uploads/2024/10/Project-2024-Professional.webp 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "EKL99IG"
    },
    {
      id: "27647",
      title: "Office 2021 Professional Plus – Reinstalable",
      category: "office",
      imageUrl: "https://res.cloudinary.com/dxs2fcnm2/image/upload/OFFICE2024C124_q1fkv7.png",
      price: 39990,
      slug: "microsoft-office-2021-professional-plus-bindpc",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["microsoft", "microsoft-office", "office", "ofimatica", "windows"],
      alt: "Office 2021 Professional Plus",
      srcset: "https://expresskeys.cl/wp-content/uploads/2021/10/2021-600x600.jpg 600w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-300x300.jpg 300w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-1024x1024.jpg 1024w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-150x150.jpg 150w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-768x768.jpg 768w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-1200x1200.jpg 1200w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-100x100.jpg 100w, https://expresskeys.cl/wp-content/uploads/2021/10/2021-500x500.jpg 500w, https://expresskeys.cl/wp-content/uploads/2021/10/2021.jpg 1420w",
      sizes: "(max-width: 600px) 100vw, 600px",
      sku: "EK82G78"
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
                <span className="text-gray-800">Ofimática</span>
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
                        className="flex items-center justify-between text-blue-600 hover:text-blue-800"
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

export default Office;