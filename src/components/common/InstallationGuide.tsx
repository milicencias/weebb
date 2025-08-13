import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Download, Key, CheckCircle } from 'lucide-react';

interface InstallationStep {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface InstallationGuideProps {
  productType: 'windows' | 'office' | 'adobe' | 'autodesk' | 'antivirus';
}

const InstallationGuide: React.FC<InstallationGuideProps> = ({ productType }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Definir los pasos de instalación según el tipo de producto
  const getInstallationSteps = (): InstallationStep[] => {
    switch (productType) {
      case 'windows':
        return [
          {
            title: 'Descargar la herramienta de instalación',
            description: 'Visita el sitio oficial de Microsoft y descarga la herramienta de creación de medios para Windows.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Crear medio de instalación',
            description: 'Ejecuta la herramienta y sigue las instrucciones para crear un USB o ISO de instalación.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Instalar Windows',
            description: 'Inicia tu equipo desde el medio de instalación y sigue el asistente para instalar Windows.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar con tu licencia',
            description: 'Una vez instalado, ve a Configuración > Sistema > Activación e ingresa la clave de producto que recibiste.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Verificar activación',
            description: 'Comprueba que Windows se ha activado correctamente en la misma sección de Activación.',
            icon: <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          }
        ];
      case 'office':
        return [
          {
            title: 'Descargar Office',
            description: 'Visita setup.office.com e inicia sesión con tu cuenta de Microsoft.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Ejecutar el instalador',
            description: 'Descarga y ejecuta el instalador de Office siguiendo las instrucciones en pantalla.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar Office',
            description: 'Abre cualquier aplicación de Office, como Word o Excel, y sigue las instrucciones para activar con tu licencia.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Verificar activación',
            description: 'Ve a Archivo > Cuenta para verificar que Office está activado correctamente.',
            icon: <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          }
        ];
      case 'adobe':
        return [
          {
            title: 'Descargar Adobe Creative Cloud',
            description: 'Visita el sitio web de Adobe y descarga el instalador de Creative Cloud.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Instalar Creative Cloud',
            description: 'Ejecuta el instalador y sigue las instrucciones para instalar la aplicación Creative Cloud.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Iniciar sesión',
            description: 'Inicia sesión con tu cuenta de Adobe en la aplicación Creative Cloud.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Instalar aplicaciones',
            description: 'Desde Creative Cloud, instala las aplicaciones de Adobe que necesites (Photoshop, Illustrator, etc.).',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar productos',
            description: 'Sigue las instrucciones para activar cada producto con tu licencia.',
            icon: <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          }
        ];
      case 'autodesk':
        return [
          {
            title: 'Crear cuenta de Autodesk',
            description: 'Regístrate o inicia sesión en el sitio web de Autodesk.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Descargar instalador',
            description: 'Desde tu cuenta, descarga el instalador del producto Autodesk que has adquirido.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Ejecutar instalación',
            description: 'Ejecuta el instalador y sigue las instrucciones para instalar el software.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar licencia',
            description: 'Una vez instalado, inicia el software y sigue las instrucciones para activar con tu número de serie o licencia.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Verificar activación',
            description: 'Comprueba que el software está correctamente activado en la sección de licencias.',
            icon: <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          }
        ];
      case 'antivirus':
        return [
          {
            title: 'Descargar el antivirus',
            description: 'Visita el sitio web oficial del antivirus y descarga el instalador.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Instalar el software',
            description: 'Ejecuta el instalador y sigue las instrucciones para instalar el antivirus.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar con tu licencia',
            description: 'Una vez instalado, introduce la clave de licencia que recibiste con tu compra.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Actualizar definiciones',
            description: 'Asegúrate de que el antivirus actualice sus definiciones de virus a la última versión.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Realizar un análisis completo',
            description: 'Ejecuta un análisis completo del sistema para verificar que todo está protegido.',
            icon: <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
          }
        ];
      default:
        return [
          {
            title: 'Descargar el software',
            description: 'Visita el sitio web oficial y descarga el instalador del software.',
            icon: <Download size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Instalar el software',
            description: 'Ejecuta el instalador y sigue las instrucciones para completar la instalación.',
            icon: <FileText size={20} className="text-blue-600 dark:text-blue-400" />
          },
          {
            title: 'Activar con tu licencia',
            description: 'Una vez instalado, introduce la clave de licencia que recibiste con tu compra.',
            icon: <Key size={20} className="text-blue-600 dark:text-blue-400" />
          }
        ];
    }
  };

  const steps = getInstallationSteps();

  return (
    <div className="mt-8 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      <button
        className="w-full flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="flex items-center">
          <FileText size={20} className="mr-2 text-blue-600 dark:text-blue-400" />
          <h3 className="text-lg font-medium">Guía de instalación y activación</h3>
        </div>
        {isOpen ? (
          <ChevronUp size={20} className="text-gray-600 dark:text-gray-400" />
        ) : (
          <ChevronDown size={20} className="text-gray-600 dark:text-gray-400" />
        )}
      </button>
      
      {isOpen && (
        <div className="p-4 bg-white dark:bg-gray-900">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="flex">
                <div className="flex-shrink-0 mr-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <div className="flex items-center mb-1">
                    {step.icon}
                    <h4 className="ml-2 text-lg font-medium">{step.title}</h4>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
            
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-md">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>¿Necesitas ayuda?</strong> Si tienes problemas durante la instalación o activación, 
                no dudes en contactar con nuestro equipo de soporte técnico a través del chat o por correo 
                electrónico a <a href="mailto:soporte@mislicencias.com" className="underline">soporte@mislicencias.com</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstallationGuide;