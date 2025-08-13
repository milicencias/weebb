import React, { useState } from 'react';
import { User, Package, CreditCard, Settings, Bell, Key } from 'lucide-react';

const MiCuenta: React.FC = () => {
  const [activeTab, setActiveTab] = useState('perfil');

  const renderContent = () => {
    switch (activeTab) {
      case 'perfil':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Información Personal</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Nombre completo</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Teléfono</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+56 9 1234 5678"
                />
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
                Guardar cambios
              </button>
            </form>
          </div>
        );
      case 'pedidos':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Mis Pedidos</h2>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg shadow border">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium">Pedido #12345</p>
                    <p className="text-sm text-gray-600">23 de abril, 2025</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    Completado
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'pagos':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Métodos de Pago</h2>
            <div className="bg-white p-6 rounded-lg shadow border">
              <p className="text-gray-600">No hay métodos de pago guardados</p>
              <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
                Agregar método de pago
              </button>
            </div>
          </div>
        );
      case 'seguridad':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Seguridad</h2>
            <div className="space-y-4">
              <button className="w-full text-left bg-white p-4 rounded-lg shadow border hover:border-blue-500 transition-colors">
                <div className="flex items-center space-x-3">
                  <Key className="text-blue-600" />
                  <span>Cambiar contraseña</span>
                </div>
              </button>
              <button className="w-full text-left bg-white p-4 rounded-lg shadow border hover:border-blue-500 transition-colors">
                <div className="flex items-center space-x-3">
                  <Bell className="text-blue-600" />
                  <span>Configurar notificaciones</span>
                </div>
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Mi Cuenta</h1>
        
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar de navegación */}
          <div className="w-full md:w-64 space-y-2">
            <button
              onClick={() => setActiveTab('perfil')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                activeTab === 'perfil'
                  ? 'bg-blue-50 text-blue-600'
                  : 'hover:bg-gray-50'
              }`}
            >
              <User size={20} />
              <span>Perfil</span>
            </button>
            
            <button
              onClick={() => setActiveTab('pedidos')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                activeTab === 'pedidos'
                  ? 'bg-blue-50 text-blue-600'
                  : 'hover:bg-gray-50'
              }`}
            >
              <Package size={20} />
              <span>Pedidos</span>
            </button>
            
            <button
              onClick={() => setActiveTab('pagos')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                activeTab === 'pagos'
                  ? 'bg-blue-50 text-blue-600'
                  : 'hover:bg-gray-50'
              }`}
            >
              <CreditCard size={20} />
              <span>Métodos de Pago</span>
            </button>
            
            <button
              onClick={() => setActiveTab('seguridad')}
              className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                activeTab === 'seguridad'
                  ? 'bg-blue-50 text-blue-600'
                  : 'hover:bg-gray-50'
              }`}
            >
              <Settings size={20} />
              <span>Seguridad</span>
            </button>
          </div>

          {/* Contenido principal */}
          <div className="flex-1 bg-white rounded-lg p-6 shadow-md">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiCuenta;