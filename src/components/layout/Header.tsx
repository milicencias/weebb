import React, { useState, useEffect, useRef } from 'react';
import { User, ShoppingCart, Search, Menu, ChevronDown, Heart, Settings, LogOut, Package, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnnouncementBanner from './AnnouncementBanner';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import LoginModal from '../auth/LoginModal';
import UserMenu from '../auth/UserMenu';
import { searchProducts, getSimilarProducts } from '../../services/searchService';
import { Product } from '../../types/product';
import { ThemeToggle } from '../common';

interface Product {
  id: string;
  title: string;
  category: string;
  slug: string;
  tags?: string[];
}

interface LoginFormProps {
    onClose: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onClose }) => {
    return (
        <div className="w-full bg-white rounded-lg p-4">
            <form className="space-y-4">
                <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-700">Usuario o email</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                            Recuérdame
                        </label>
                    </div>
                </div>
                <div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                        Iniciar sesión
                    </button>
                </div>
                <div className="text-center text-sm">
                    <a href="/register" className="font-medium text-blue-600 hover:text-blue-500">
                        Crear una cuenta
                    </a>
                </div>
            </form>
        </div>
    );
};

const AccountMenu: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [isLoggedIn] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    return (
        <div 
            ref={menuRef}
            className="fixed right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-xl p-4 z-50"
            style={{
                maxHeight: 'calc(100vh - 80px)',
                overflowY: 'auto',
                transform: 'translateX(-16px)'
            }}
        >
            {!isLoggedIn ? (
                <LoginForm onClose={onClose} />
            ) : (
                <div className="space-y-4">
                    <div className="border-b pb-2">
                        <h3 className="font-medium text-lg">Mi Cuenta</h3>
                        <p className="text-sm text-gray-600">Bienvenido, Usuario</p>
                    </div>
                    
                    <div className="space-y-3">
                        <a href="/perfil" className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-md hover:bg-gray-50">
                            <User size={28} />
                            <span>Mi Perfil</span>
                        </a>
                        
                        <a href="/pedidos" className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-md hover:bg-gray-50">
                            <Package size={20} />
                            <span>Mis Pedidos</span>
                        </a>
                        
                        <a href="/pagos" className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-md hover:bg-gray-50">
                            <CreditCard size={20} />
                            <span>Métodos de Pago</span>
                        </a>
                        
                        <a href="/configuracion" className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors p-2 rounded-md hover:bg-gray-50">
                            <Settings size={20} />
                            <span>Configuración</span>
                        </a>
                    </div>

                    <div className="pt-3 border-t">
                        <button 
                            className="flex w-full items-center space-x-3 text-red-600 hover:text-red-700 transition-colors p-2 rounded-md hover:bg-red-50"
                            onClick={() => {
                                onClose();
                            }}
                        >
                            <LogOut size={20} />
                            <span>Cerrar Sesión</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// Componente Header
const Header: React.FC = () => {
    const [wishlistCount] = useState(0);
    const { getCartCount } = useCart();
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<Product[]>([]);
    const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const { user } = useAuth();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowSearch(false);
                setSearchQuery('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    useEffect(() => {
        if (searchQuery.trim() === '') {
            setSearchResults([]);
            setSimilarProducts([]);
            return;
        }

        // Añadir un pequeño retraso para evitar búsquedas excesivas mientras se escribe
        const searchTimeout = setTimeout(() => {
            setIsSearching(true);
            
            try {
                // Usar el servicio de búsqueda para encontrar productos
                const results = searchProducts(searchQuery);
                setSearchResults(results);

                // Si no hay resultados, mostrar productos similares o recomendados
                if (results.length === 0) {
                    const similar = getSimilarProducts(searchQuery, 4);
                    setSimilarProducts(similar);
                } else {
                    setSimilarProducts([]);
                }
            } catch (error) {
                console.error('Error al buscar productos:', error);
            } finally {
                setIsSearching(false);
            }
        }, 300); // 300ms de retraso

        return () => clearTimeout(searchTimeout);
    }, [searchQuery]);
    
    // Efecto para enfocar el campo de búsqueda cuando se abre
    useEffect(() => {
        if (showSearch && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [showSearch]);

    return (
        <>
            <AnnouncementBanner />
            <header className="sticky top-0 z-50 h-[68px]">
                <div className="bg-white shadow-md">
                <div className="container mx-auto px-4 py-[8px]">
                    <div className="flex justify-between items-center">
                        <div className="w-1/3 flex justify-start items-center">
                            <button 
                                onClick={() => setShowLoginModal(true)}
                                className="flex items-center cursor-pointer hover:opacity-90 transition-opacity"
                            >
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    width="32" 
                                    height="32" 
                                    viewBox="0 0 24 24" 
                                    className="mr-2"
                                >
                                    <path d="M7 17a5.007 5.007 0 0 0 4.898-4H14v2h2v-2h2v3h2v-3h1v-2h-9.102A5.007 5.007 0 0 0 7 7c-2.757 0-5 2.243-5 5s2.243 5 5 5zm0-8c1.654 0 3 1.346 3 3s-1.346 3-3 3-3-1.346-3-3 1.346-3 3-3z" fill="#FFD700"/>
                                </svg>
                                <span className="text-[#003087] font-bold text-lg">Mis Licencias</span>
                            </button>
                        </div>
                        
                        <div className="w-1/3 flex justify-center items-center">
                            <a href="/" className="block">
                                <img src="http://imgfz.com/i/aNhjfms.png" 
                                     alt="Logo Central" 
                                     className="h-16 object-contain" />
                            </a>
                        </div>

                        <div className="w-1/3 flex justify-end items-center gap-8">
                            {/* Icono de búsqueda */}
                            <ThemeToggle />
                            <div className="relative" ref={searchRef}>
                                <button 
                                    className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 p-2 relative"
                                    onClick={() => setShowSearch(!showSearch)}
                                    aria-label="Buscar productos"
                                    title="Buscar productos"
                                >
                                    <Search size={28} />
                                    {showSearch && (
                                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 rounded-full"></span>
                                    )}
                                </button>
                                {showSearch && (
                                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-md shadow-lg z-50 p-4">
                                        <div className="relative">
                                            <div className="relative">
                                                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                                    <Search size={16} />
                                                </div>
                                                <input
                                                    ref={searchInputRef}
                                                    type="text"
                                                    placeholder="Buscar productos, categorías, marcas..."
                                                    className="w-full px-3 py-2 pl-9 pr-8 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Escape') {
                                                            setShowSearch(false);
                                                            setSearchQuery('');
                                                        } else if (e.key === 'Enter' && searchResults.length > 0) {
                                                            // Navegar al primer resultado al presionar Enter
                                                            window.location.href = `/products/${searchResults[0].slug}`;
                                                            setShowSearch(false);
                                                        }
                                                    }}
                                                />
                                                {searchQuery && (
                                                    <button
                                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                                        onClick={() => setSearchQuery('')}
                                                        aria-label="Limpiar búsqueda"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                            <line x1="18" y1="6" x2="6" y2="18"></line>
                                                            <line x1="6" y1="6" x2="18" y2="18"></line>
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                            
                                            {searchQuery && searchQuery.length > 1 && !isSearching && searchResults.length === 0 && (
                                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
                                                    Sin resultados
                                                </div>
                                            )}
                                            
                                            {/* Sugerencias rápidas de búsqueda */}
                                            {!searchQuery && (
                                                <div className="mt-2 px-2">
                                                    <div className="text-xs text-gray-500 mb-1">Búsquedas populares:</div>
                                                    <div className="flex flex-wrap gap-1">
                                                        {['Windows', 'Office', 'Adobe', 'Antivirus', 'AutoCAD'].map((term) => (
                                                            <button
                                                                key={term}
                                                                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-full"
                                                                onClick={() => setSearchQuery(term)}
                                                            >
                                                                {term}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        {isSearching && (
                                            <div className="flex justify-center items-center py-2">
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                                                <span className="ml-2 text-xs text-gray-500">Buscando...</span>
                                            </div>
                                        )}
                                        {searchResults.length > 0 && (
                                            <div className="mt-2 space-y-1 max-h-72 overflow-y-auto">
                                                <div className="text-xs font-medium text-blue-600 mb-1 px-2 flex justify-between items-center">
                                                    <span>{searchResults.length} resultados encontrados</span>
                                                    <button 
                                                        className="text-xs text-gray-500 hover:text-blue-600"
                                                        onClick={() => setShowSearch(false)}
                                                    >
                                                        Ver todos
                                                    </button>
                                                </div>
                                                
                                                {/* Agrupar resultados por categoría */}
                                                {(() => {
                                                    // Agrupar productos por categoría
                                                    const groupedResults: Record<string, Product[]> = {};
                                                    searchResults.forEach(product => {
                                                        if (!groupedResults[product.category]) {
                                                            groupedResults[product.category] = [];
                                                        }
                                                        groupedResults[product.category].push(product);
                                                    });
                                                    
                                                    // Mostrar productos agrupados por categoría
                                                    return Object.entries(groupedResults).map(([category, products]) => (
                                                        <div key={category} className="mb-2">
                                                            <div className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1">
                                                                {category} ({products.length})
                                                            </div>
                                                            <div className="space-y-1">
                                                                {products.map((product) => (
                                                                    <Link 
                                                                        key={product.id} 
                                                                        to={`/products/${product.slug}`}
                                                                        className="flex items-start p-2 hover:bg-gray-100 rounded-md"
                                                                        onClick={() => setShowSearch(false)}
                                                                    >
                                                                        {product.imageUrl && (
                                                                            <div className="w-10 h-10 mr-2 flex-shrink-0 border border-gray-200 rounded">
                                                                                <img 
                                                                                    src={product.imageUrl} 
                                                                                    alt={product.title}
                                                                                    className="w-full h-full object-contain p-1"
                                                                                />
                                                                            </div>
                                                                        )}
                                                                        <div className="flex-1 min-w-0">
                                                                            <div className="text-sm font-medium truncate">{product.title}</div>
                                                                            <div className="flex justify-between items-center">
                                                                                {product.tags && product.tags.length > 0 && (
                                                                                    <div className="flex flex-wrap gap-1">
                                                                                        {product.tags.slice(0, 2).map((tag, idx) => (
                                                                                            <span 
                                                                                                key={idx} 
                                                                                                className="text-[10px] bg-gray-100 text-gray-600 px-1 rounded"
                                                                                            >
                                                                                                {tag}
                                                                                            </span>
                                                                                        ))}
                                                                                    </div>
                                                                                )}
                                                                                <div className="text-xs font-bold text-blue-600">
                                                                                    ${typeof product.price === 'number' ? product.price.toLocaleString() : product.price}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ));
                                                })()}
                                            </div>
                                        )}
                                        {searchQuery && searchResults.length === 0 && !isSearching && (
                                            <div className="mt-2 text-sm text-gray-500">
                                                <div className="px-2 py-1 text-center font-medium">
                                                    No se encontraron productos para "{searchQuery}"
                                                </div>
                                                
                                                {similarProducts.length > 0 && (
                                                    <>
                                                        <div className="mt-3 mb-1 px-2 text-xs font-medium text-blue-600 flex justify-between items-center">
                                                            <span>Productos recomendados:</span>
                                                            <span className="text-xs text-gray-500">Basado en tu búsqueda</span>
                                                        </div>
                                                        <div className="space-y-1">
                                                            {similarProducts.map((product) => (
                                                                <Link 
                                                                    key={product.id} 
                                                                    to={`/products/${product.slug}`}
                                                                    className="flex items-start p-2 hover:bg-gray-100 rounded-md"
                                                                    onClick={() => setShowSearch(false)}
                                                                >
                                                                    {product.imageUrl && (
                                                                        <div className="w-10 h-10 mr-2 flex-shrink-0 border border-gray-200 rounded">
                                                                            <img 
                                                                                src={product.imageUrl} 
                                                                                alt={product.title}
                                                                                className="w-full h-full object-contain p-1"
                                                                            />
                                                                        </div>
                                                                    )}
                                                                    <div className="flex-1 min-w-0">
                                                                        <div className="text-sm font-medium truncate">{product.title}</div>
                                                                        <div className="flex justify-between items-center">
                                                                            <div className="text-xs text-gray-500">{product.category}</div>
                                                                            <div className="text-xs font-bold text-blue-600">
                                                                                ${typeof product.price === 'number' ? product.price.toLocaleString() : product.price}
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                        
                                                        <div className="mt-2 text-center">
                                                            <button 
                                                                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                                                                onClick={() => setShowSearch(false)}
                                                            >
                                                                Ver todos los productos
                                                            </button>
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                            
                            {/* Icono de usuario */}
                            <div className="relative">
                                {user ? (
                                    <UserMenu />
                                ) : (
                                    <button
                                        onClick={() => setShowLoginModal(true)}
                                        className="text-gray-700 hover:text-blue-600 p-2"
                                    >
                                        <User size={28} />
                                    </button>
                                )}
                            </div>
                            
                            {/* Icono de WhatsApp */}
                            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="p-2">
                                <img 
                                    src="http://imgfz.com/i/ASZX42D.png" 
                                    alt="WhatsApp" 
                                    className="h-7 w-7 object-contain" 
                                />
                            </a>
                            
                            {/* Icono de carrito con contador */}
                            <Link to="/cart" className="text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 relative">
                                <ShoppingCart size={28} />
                                {getCartCount() > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-blue-800 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                        {getCartCount()}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                    </div>
                </div>
            </header>
            
            {/* Login Modal */}
            <LoginModal 
                isOpen={showLoginModal} 
                onClose={() => setShowLoginModal(false)} 
            />
            
            {/* Estilos para la animación de marquesina */}
            <style dangerouslySetInnerHTML={{__html: `
                .pause {
                    animation-play-state: paused;
                }
                
                @media (prefers-reduced-motion: reduce) {
                    .animate-marquee {
                        animation: none;
                    }
                }
            `}} />
        </>
    );
};

// Componente Navbar (ahora vacío ya que las categorías se muestran en el Header)
const Navbar: React.FC = () => {
    return null;
};

// Componente principal que combina Header y Navbar
const MainHeader: React.FC = () => {
    return (
        <>
            <Header />
            <Navbar />
        </>
    );
};

export default MainHeader;
export { Header, Navbar };