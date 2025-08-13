import React from 'react';

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  price: {
    min: number;
    max: number;
  };
  rating: number;
  reviews: number;
  url: string;
  inStock: boolean;
  onSale?: boolean;
  salePrice?: number;
}

interface QuickViewProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const QuickView: React.FC<QuickViewProps> = ({ product, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 sm:mt-0 sm:text-left w-full">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                    {product.name}
                  </h3>
                  <button
                    type="button"
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none"
                    onClick={onClose}
                  >
                    <span className="sr-only">Cerrar</span>
                    <svg className="h-6 w-6" fill="none" viewBox="0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="aspect-w-1 aspect-h-1">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-center object-cover rounded-lg"
                    />
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 uppercase mb-2">{product.category}</p>
                    
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`star ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="ml-2 text-sm text-gray-500">({product.reviews} reseñas)</span>
                    </div>

                    <div className="mb-4">
                      <span className="text-xl font-medium text-gray-900">
                        {product.salePrice ? (
                          <>
                            <del className="text-gray-500 mr-2">
                              ${product.price.max.toLocaleString('es-CL')}
                            </del>
                            <span className="text-red-600">
                              ${product.salePrice.toLocaleString('es-CL')}
                            </span>
                          </>
                        ) : (
                          <>
                            ${product.price.min.toLocaleString('es-CL')} - ${product.price.max.toLocaleString('es-CL')}
                          </>
                        )}
                        <small className="text-gray-500 text-sm"> + IVA</small>
                      </span>
                    </div>

                    <div className="mt-6">
                      <a
                        href={product.url}
                        className="w-full bg-black text-white px-6 py-3 rounded-md text-center inline-block hover:bg-gray-800 transition-colors"
                      >
                        Ver detalles del producto
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickView;
