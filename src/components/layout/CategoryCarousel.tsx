import React from 'react';

interface Category {
  name: string;
  image: string;
  url: string;
}

const categories: Category[] = [
  {
    name: 'MacOS',
    image: 'http://imgfz.com/i/C12F0jG.png',
    url: '/category/macos'
  },
  {
    name: 'Office',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/office-310x264.png',
    url: '/category/office'
  },
  {
    name: 'Windows',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/windows-310x264.png',
    url: '/category/windows'
  },
  {
    name: 'Adobe',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/adobe-310x264.png',
    url: '/category/adobe'
  },
  {
    name: 'Autodesk',
    image: 'http://imgfz.com/i/vDF7Jk9.png',
    url: '/category/autodesk'
  },
  {
    name: 'Antivirus',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/antivirus-310x264.png',
    url: '/category/antivirus'
  },
  {
    name: 'Project',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/project-310x264.png',
    url: '/category/project'
  },
  {
    name: 'Visio',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/visio-310x264.png',
    url: '/category/visio'
  },
  {
    name: 'Servicios',
    image: 'https://licenciasdigitales.cl/wp-content/uploads/2024/11/servicios-310x264.png',
    url: '/category/servicios'
  }
];

const CategoryCarousel: React.FC = () => {
  return (
    <div className="bg-white sticky top-[72px] z-40">
      <div className="container mx-auto py-4">
        <div className="flex justify-between items-center overflow-x-auto no-scrollbar">
          {categories.map((category, index) => (
            <div key={index} className="category-item text-center flex-shrink-0 mx-2 min-w-[100px]">
              <a href={category.url}>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-16 h-16 mx-auto rounded-md"
                />
                <h4 className="mt-1 text-xs font-medium text-gray-700">
                  {category.name}
                </h4>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryCarousel;