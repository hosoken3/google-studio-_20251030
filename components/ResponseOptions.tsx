
import React from 'react';
import type { ResponseOption } from '../types';

interface ResponseOptionsProps {
  options: ResponseOption[];
  onSelect: (option: ResponseOption) => void;
  disabled: boolean;
}

const ResponseOptions: React.FC<ResponseOptionsProps> = ({ options, onSelect, disabled }) => {
  if (options.length === 0) {
    return null;
  }

  return (
    <div className="flex-shrink-0 bg-white/80 backdrop-blur-sm border-t border-gray-200 p-3 shadow-inner">
      <div className="space-y-2">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(option)}
            disabled={disabled}
            className="w-full text-center bg-white text-[#4A90E2] border-2 border-[#4A90E2] font-semibold py-3 px-4 rounded-full shadow-sm hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ease-in-out transform hover:scale-105"
          >
            {option.text}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ResponseOptions;
