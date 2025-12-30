
import React from 'react';
import { CATEGORIES } from '../constants';
import { ServiceCategory } from '../types';

interface CategoryGridProps {
  selected: ServiceCategory | null;
  onSelect: (id: ServiceCategory) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ selected, onSelect }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-7xl mx-auto px-4 py-8">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center justify-center p-6 rounded-3xl transition-all duration-300 border-2 ${
            selected === cat.id 
            ? 'bg-blue-50 border-blue-500 shadow-inner scale-95' 
            : 'bg-white border-transparent shadow-md hover:shadow-xl hover:-translate-y-1'
          }`}
        >
          <span className="text-4xl mb-3">{cat.icon}</span>
          <span className={`font-semibold text-sm ${selected === cat.id ? 'text-blue-700' : 'text-gray-700'}`}>
            {cat.label}
          </span>
        </button>
      ))}
    </div>
  );
};
