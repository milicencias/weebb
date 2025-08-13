import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types/product';

// Definir los tipos para el estado global
interface AppState {
  // Estado del carrito
  cart: {
    items: CartItem[];
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getCount: () => number;
  };
  
  // Estado de comparación
  compare: {
    items: Product[];
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    clearItems: () => void;
    isInCompare: (productId: string) => boolean;
  };
  
  // Estado de notificaciones
  notifications: {
    stockSubscriptions: StockSubscription[];
    subscribeToStock: (productId: string, email: string) => void;
    unsubscribeFromStock: (productId: string, email: string) => void;
    isSubscribed: (productId: string, email: string) => boolean;
  };
  
  // Estado de tema
  theme: {
    current: 'light' | 'dark';
    toggle: () => void;
  };
  
  // Estado de usuario
  user: {
    isAuthenticated: boolean;
    data: UserData | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    updateProfile: (data: Partial<UserData>) => void;
  };
  
  // Estado de búsqueda
  search: {
    query: string;
    results: Product[];
    history: SearchHistoryItem[];
    setQuery: (query: string) => void;
    clearHistory: () => void;
    removeFromHistory: (query: string) => void;
  };
}

// Tipos auxiliares
interface CartItem extends Product {
  quantity: number;
}

interface StockSubscription {
  productId: string;
  email: string;
  createdAt: number;
}

interface SearchHistoryItem {
  query: string;
  timestamp: number;
}

interface UserData {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin';
}

// Crear el store con Zustand
export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Estado del carrito
      cart: {
        items: [],
        addItem: (product, quantity = 1) => {
          set(state => {
            const existingItemIndex = state.cart.items.findIndex(item => item.id === product.id);
            
            if (existingItemIndex >= 0) {
              // Si el producto ya está en el carrito, actualizar la cantidad
              const updatedItems = [...state.cart.items];
              updatedItems[existingItemIndex].quantity += quantity;
              return { cart: { ...state.cart, items: updatedItems } };
            } else {
              // Si el producto no está en el carrito, añadirlo
              return { 
                cart: { 
                  ...state.cart, 
                  items: [...state.cart.items, { ...product, quantity }] 
                } 
              };
            }
          });
        },
        removeItem: (productId) => {
          set(state => ({
            cart: {
              ...state.cart,
              items: state.cart.items.filter(item => item.id !== productId)
            }
          }));
        },
        updateQuantity: (productId, quantity) => {
          if (quantity <= 0) {
            get().cart.removeItem(productId);
            return;
          }
          
          set(state => ({
            cart: {
              ...state.cart,
              items: state.cart.items.map(item => 
                item.id === productId ? { ...item, quantity } : item
              )
            }
          }));
        },
        clearCart: () => {
          set(state => ({ cart: { ...state.cart, items: [] } }));
        },
        getTotal: () => {
          return get().cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        },
        getCount: () => {
          return get().cart.items.reduce((count, item) => count + item.quantity, 0);
        }
      },
      
      // Estado de comparación
      compare: {
        items: [],
        addItem: (product) => {
          // Limitar a 4 productos para comparar
          if (get().compare.items.length >= 4) {
            return;
          }
          
          // Verificar si el producto ya está en la lista
          if (get().compare.isInCompare(product.id)) {
            return;
          }
          
          set(state => ({
            compare: {
              ...state.compare,
              items: [...state.compare.items, product]
            }
          }));
        },
        removeItem: (productId) => {
          set(state => ({
            compare: {
              ...state.compare,
              items: state.compare.items.filter(item => item.id !== productId)
            }
          }));
        },
        clearItems: () => {
          set(state => ({ compare: { ...state.compare, items: [] } }));
        },
        isInCompare: (productId) => {
          return get().compare.items.some(item => item.id === productId);
        }
      },
      
      // Estado de notificaciones
      notifications: {
        stockSubscriptions: [],
        subscribeToStock: (productId, email) => {
          // Verificar si ya está suscrito
          if (get().notifications.isSubscribed(productId, email)) {
            return;
          }
          
          set(state => ({
            notifications: {
              ...state.notifications,
              stockSubscriptions: [
                ...state.notifications.stockSubscriptions,
                {
                  productId,
                  email,
                  createdAt: Date.now()
                }
              ]
            }
          }));
        },
        unsubscribeFromStock: (productId, email) => {
          set(state => ({
            notifications: {
              ...state.notifications,
              stockSubscriptions: state.notifications.stockSubscriptions.filter(
                subscription => !(subscription.productId === productId && subscription.email === email)
              )
            }
          }));
        },
        isSubscribed: (productId, email) => {
          return get().notifications.stockSubscriptions.some(
            subscription => subscription.productId === productId && subscription.email === email
          );
        }
      },
      
      // Estado de tema
      theme: {
        current: 'light',
        toggle: () => {
          set(state => ({
            theme: {
              ...state.theme,
              current: state.theme.current === 'light' ? 'dark' : 'light'
            }
          }));
        }
      },
      
      // Estado de usuario
      user: {
        isAuthenticated: false,
        data: null,
        login: async (email, password) => {
          // Simulación de login
          return new Promise<void>((resolve, reject) => {
            setTimeout(() => {
              if (email === 'demo@example.com' && password === 'password') {
                set(state => ({
                  user: {
                    ...state.user,
                    isAuthenticated: true,
                    data: {
                      id: '1',
                      email,
                      name: 'Usuario Demo',
                      role: 'user'
                    }
                  }
                }));
                resolve();
              } else {
                reject(new Error('Credenciales inválidas'));
              }
            }, 1000);
          });
        },
        logout: () => {
          set(state => ({
            user: {
              ...state.user,
              isAuthenticated: false,
              data: null
            }
          }));
        },
        updateProfile: (data) => {
          set(state => ({
            user: {
              ...state.user,
              data: state.user.data ? { ...state.user.data, ...data } : null
            }
          }));
        }
      },
      
      // Estado de búsqueda
      search: {
        query: '',
        results: [],
        history: [],
        setQuery: (query) => {
          set(state => ({
            search: {
              ...state.search,
              query
            }
          }));
          
          // Si la consulta no está vacía, añadirla al historial
          if (query.trim() !== '') {
            const normalizedQuery = query.trim().toLowerCase();
            const timestamp = Date.now();
            
            set(state => {
              // Verificar si la consulta ya existe en el historial
              const existingIndex = state.search.history.findIndex(
                item => item.query.toLowerCase() === normalizedQuery
              );
              
              let newHistory = [...state.search.history];
              
              // Si existe, eliminarla para añadirla de nuevo al principio
              if (existingIndex >= 0) {
                newHistory.splice(existingIndex, 1);
              }
              
              // Añadir la nueva consulta al principio
              newHistory = [
                { query: normalizedQuery, timestamp },
                ...newHistory
              ].slice(0, 10); // Limitar a 10 elementos
              
              return {
                search: {
                  ...state.search,
                  history: newHistory
                }
              };
            });
          }
        },
        clearHistory: () => {
          set(state => ({
            search: {
              ...state.search,
              history: []
            }
          }));
        },
        removeFromHistory: (query) => {
          const normalizedQuery = query.trim().toLowerCase();
          
          set(state => ({
            search: {
              ...state.search,
              history: state.search.history.filter(
                item => item.query.toLowerCase() !== normalizedQuery
              )
            }
          }));
        }
      }
    }),
    {
      name: 'app-store',
      partialize: (state) => ({
        cart: { items: state.cart.items },
        compare: { items: state.compare.items },
        notifications: { stockSubscriptions: state.notifications.stockSubscriptions },
        theme: { current: state.theme.current },
        search: { history: state.search.history }
      })
    }
  )
);

export default useStore;