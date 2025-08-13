import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ChevronRight, ChevronLeft, Check } from 'lucide-react';

interface Question {
  id: string;
  text: string;
  options: {
    id: string;
    text: string;
    image?: string;
    nextQuestion?: string;
    category?: string;
    tags?: string[];
  }[];
}

const questions: Question[] = [
  {
    id: 'purpose',
    text: '¿Para qué necesitas el software?',
    options: [
      { 
        id: 'design', 
        text: 'Diseño y creatividad', 
        image: 'https://res.cloudinary.com/dxs2fcnm2/image/upload/cat.reve_20240907_145022_0000-1000x1000.png_1_jf7cbe.jpg',
        nextQuestion: 'design-type' 
      },
      { 
        id: 'office', 
        text: 'Ofimática y productividad', 
        image: 'https://revechl.cl/wp-content/uploads/2024/09/cat.reve_20240907_145022_0002-1000x1000.png.webp',
        nextQuestion: 'office-type' 
      },
      { 
        id: 'engineering', 
        text: 'Ingeniería y CAD', 
        image: 'https://revechl.cl/wp-content/uploads/2024/09/cat.reve_20240907_145022_0001-1000x1000.png.webp',
        nextQuestion: 'engineering-type' 
      },
      { 
        id: 'security', 
        text: 'Seguridad y protección', 
        category: 'Antivirus'
      }
    ]
  },
  {
    id: 'design-type',
    text: '¿Qué tipo de diseño necesitas hacer?',
    options: [
      { id: 'photo', text: 'Edición de fotos', tags: ['photo', 'editing'], category: 'Adobe' },
      { id: 'vector', text: 'Diseño vectorial', tags: ['vector', 'design'], category: 'Adobe' },
      { id: 'video', text: 'Edición de video', tags: ['video', 'editing'], category: 'Adobe' },
      { id: 'all-design', text: 'Todo lo anterior', category: 'Adobe' }
    ]
  },
  {
    id: 'office-type',
    text: '¿Qué tipo de licencia de Office prefieres?',
    options: [
      { id: 'subscription', text: 'Suscripción (Microsoft 365)', tags: ['microsoft-365', 'subscription'], category: 'Microsoft' },
      { id: 'perpetual', text: 'Licencia perpetua (Office 2024)', tags: ['office', 'perpetual'], category: 'Microsoft' },
      { id: 'specific', text: 'Aplicaciones específicas', nextQuestion: 'office-apps' }
    ]
  },
  {
    id: 'office-apps',
    text: '¿Qué aplicaciones específicas necesitas?',
    options: [
      { id: 'project', text: 'Microsoft Project', category: 'Microsoft', tags: ['project'] },
      { id: 'visio', text: 'Microsoft Visio', category: 'Microsoft', tags: ['visio'] }
    ]
  },
  {
    id: 'engineering-type',
    text: '¿Qué tipo de software de ingeniería necesitas?',
    options: [
      { id: 'cad', text: 'Diseño CAD', category: 'Autodesk', tags: ['cad', 'design'] },
      { id: '3d', text: 'Modelado 3D', category: 'Autodesk', tags: ['3d', 'modeling'] },
      { id: 'architecture', text: 'Arquitectura', category: 'Autodesk', tags: ['architecture', 'revit'] },
      { id: 'civil', text: 'Ingeniería Civil', category: 'Autodesk', tags: ['civil', 'engineering'] }
    ]
  }
];

const ProductWizard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [currentQuestionId, setCurrentQuestionId] = useState('purpose');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [history, setHistory] = useState<string[]>([]);
  const navigate = useNavigate();

  const currentQuestion = questions.find(q => q.id === currentQuestionId);

  const handleOptionSelect = (optionId: string, option: any) => {
    const newAnswers = { ...answers, [currentQuestionId]: optionId };
    setAnswers(newAnswers);
    
    if (option.nextQuestion) {
      setHistory([...history, currentQuestionId]);
      setCurrentQuestionId(option.nextQuestion);
    } else if (option.category) {
      // Navegar a la categoría o aplicar filtros
      if (option.tags && option.tags.length > 0) {
        navigate(`/category/${option.category.toLowerCase()}?tags=${option.tags.join(',')}`);
      } else {
        navigate(`/category/${option.category.toLowerCase()}`);
      }
      onClose();
    }
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prevQuestion = history[history.length - 1];
      setCurrentQuestionId(prevQuestion);
      setHistory(history.slice(0, -1));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Asistente de selección</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            aria-label="Cerrar"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          {currentQuestion && (
            <>
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">{currentQuestion.text}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {currentQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    className="flex flex-col items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    onClick={() => handleOptionSelect(option.id, option)}
                  >
                    {option.image && (
                      <img 
                        src={option.image} 
                        alt={option.text} 
                        className="w-24 h-24 object-contain mb-3"
                        loading="lazy"
                      />
                    )}
                    <span className="text-gray-800 dark:text-gray-200 font-medium">{option.text}</span>
                    {answers[currentQuestionId] === option.id && (
                      <Check size={20} className="text-green-500 mt-2" />
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        
        <div className="flex justify-between p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={handleBack}
            className="px-4 py-2 text-gray-700 dark:text-gray-300 flex items-center disabled:opacity-50"
            disabled={history.length === 0}
          >
            <ChevronLeft size={20} className="mr-1" />
            Atrás
          </button>
          
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductWizard;