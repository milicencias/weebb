import React from 'react';
import { Scale } from 'lucide-react';
import { useCompare } from '../../contexts/CompareContext';

interface CompareButtonProps {
  productId: string;
}

const CompareButton: React.FC<CompareButtonProps> = ({ productId }) => {
  const { isInCompare, toggleCompare } = useCompare();
  const isSelected = isInCompare(productId);

  return (
    <button
      className={`p-1.5 rounded-full transition-colors ${
        isSelected 
          ? 'bg-blue-600 text-white hover:bg-blue-700' 
          : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
      }`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleCompare(productId);
      }}
      aria-label={isSelected ? "Quitar de comparación" : "Añadir a comparación"}
      title={isSelected ? "Quitar de comparación" : "Añadir a comparación"}
    >
      <Scale size={16} />
    </button>
  );
};

export default CompareButton;