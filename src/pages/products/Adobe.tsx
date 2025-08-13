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
  isFeatured?: boolean;
  tags?: string[];
  alt?: string;
  srcset?: string;
  sizes?: string;
  gtmData?: {
    internal_id: number;
    item_id: number;
    item_name: string;
    sku: number;
    price: number;
    stocklevel?: any;
    stockstatus: string;
    google_business_vertical: string;
    item_category: string;
    item_category2: string;
    item_brand: string;
    productlink: string;
    item_list_name: string;
    index: number;
    product_type: string;
  };
  originalPrice?: number;
  badge?: string;
}

const Adobe: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: "7718797770870",
      title: "Acrobat Pro PDF - Mac OS, Windows",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985",
      price: 39.99,
      originalPrice: 139.99,
      slug: "adobe-acrobat-pro-pdf-software-mac-os-windows",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "acrobat", "pdf", "mac", "windows"],
      alt: "Adobe - Software Acrobat Pro PDF - Mac OS, Windows",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_ACROBAT_PRO_FOR_WIN.png?v=1746177985 1212w",
      sizes: "(min-width: 1000px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722550493302",
      title: "Adobe After Effects 2025 ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835",
      price: 49.99,
      originalPrice: 149.00,
      slug: "adobe-after-effects-2025-v25-2-2-002",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "after-effects", "video", "animation", "mac", "windows"],
      alt: "Adobe After Effects 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/ggg.png?v=1746179835 1207w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722546987126",
      title: "Adobe Illustrator 2025 ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737",
      price: 25.99,
      originalPrice: 89.99,
      slug: "adobe-illustrator-2025-v29-5-0-137",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "illustrator", "design", "vector", "mac", "windows"],
      alt: "Adobe Illustrator 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/71FrTRKfEqL._SL1500.png?v=1746178737 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722548527222",
      title: "Adobe InDesign 2025 ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471",
      price: 19.99,
      originalPrice: 89.99,
      slug: "adobe-indesign-2025-v20-2-0-036",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "indesign", "design", "layout", "mac", "windows"],
      alt: "Adobe InDesign 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/hhhhhhhhhhhhhh.png?v=1746179471 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722546298998",
      title: "Adobe Lightroom Classic 2025 ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/ADOBELIGHTROOMCLASSIC_5cf000ef-f461-4838-a90d-e4528c27caf9_1.png?v=1746178665",
      price: 19.99,
      originalPrice: 89.99,
      slug: "adobe-lightroom-classic-2025-v14-2",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "lightroom", "photo", "editing", "mac", "windows"],
      alt: "Adobe Lightroom Classic 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/ADOBELIGHTROOMCLASSIC_5cf000ef-f461-4838-a90d-e4528c27caf9_1.png?v=1746178665&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/ADOBELIGHTROOMCLASSIC_5cf000ef-f461-4838-a90d-e4528c27caf9_1.png?v=1746178665&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/ADOBELIGHTROOMCLASSIC_5cf000ef-f461-4838-a90d-e4528c27caf9_1.png?v=1746178665 416w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722548002934",
      title: "Adobe Media Encoder 2025",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139",
      price: 19.99,
      originalPrice: 69.99,
      slug: "adobe-media-encoder-2025",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "media-encoder", "video", "encoding", "mac", "windows"],
      alt: "Adobe Media Encoder 2025",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/JJJJJJ.png?v=1746184139 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722541580406",
      title: "Adobe Photoshop 2025 ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184",
      price: 21.99,
      originalPrice: 99.99,
      slug: "adobe-photoshop-2025",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "photoshop", "photo", "editing", "mac", "windows"],
      alt: "Adobe Photoshop 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/ADOBE_photoshop.png?v=1746178184 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722549837942",
      title: "Adobe Premiere Pro 2025 ",
    category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692",
      price: 39.99,
      originalPrice: 99.99,
      slug: "adobe-premiere-pro-2025-v25-2-3-004",
      isVariable: false,
    reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "premiere-pro", "video", "editing", "mac", "windows"],
      alt: "Adobe Premiere Pro 2025 ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/rrrrrrr.png?v=1746179692 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "7722547413110",
      title: "Adobe XD ",
      category: "adobe",
      imageUrl: "https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240",
      price: 14.99,
      originalPrice: 69.99,
      slug: "adobe-xd-58-0-12-9",
      isVariable: false,
      reviews: {
        average: 5,
        count: 1
      },
      tags: ["adobe", "xd", "design", "ui", "ux", "mac", "windows"],
      alt: "Adobe XD ",
      srcset: "https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=165 165w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=360 360w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=533 533w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=720 720w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=940 940w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240&width=1066 1066w, https://mydigitalgrove.com/cdn/shop/files/71QPGS3QQqL._SL1500.png?v=1746179240 1212w",
      sizes: "(min-width: 1200px) 267px, (min-width: 990px) calc((100vw - 130px) / 4), (min-width: 750px) calc((100vw - 120px) / 3), calc((100vw - 35px) / 2)"
    },
    {
      id: "adobe-cc-1mes",
      title: "Adobe Creative Cloud - 1 mes",
      category: "adobe",
      imageUrl: "https://licenciasdigitales.cl/wp-content/uploads/2024/03/adobe1mes-300x300.jpg",
      price: 15990,
      originalPrice: 15990,
      slug: "adobe-creative-cloud-1mes",
      isVariable: false,
      reviews: {
        average: 5,
        count: 0
      },
      tags: ["adobe", "creative-cloud", "diseño", "mac", "windows"],
      alt: "Adobe Creative Cloud - 1 mes",
      srcset: "https://licenciasdigitales.cl/wp-content/uploads/2024/03/adobe1mes-300x300.jpg 300w",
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
                <span className="text-gray-800">Adobe</span>
              </nav>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-2 py-2">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-1/4 hidden lg:block">
            <div className="sticky top-[100px]">
              <div className="bg-white p-2 rounded-lg shadow">
                <h3 className="text-lg font-semibold mb-2">Categorías</h3>
                <div className="h-0.5 bg-gray-200 mb-2"></div>
                <nav className="category-menu">
                  <ul className="space-y-1">
                    <li className="relative group">
                      <Link 
                        to="/design"
                        className="flex items-center justify-between text-blue-600 hover:text-blue-800"
                      >
                        Diseño
                        <span className="transform transition-transform group-hover:rotate-180">▼</span>
                      </Link>
                      <ul className="ml-4 mt-2 space-y-2 hidden group-hover:block">
                        <li>
                          <Link 
                            to="/design"
                            className="text-blue-600 hover:text-blue-800"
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {products.length === 0 ? (
                <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-4">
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

export default Adobe;