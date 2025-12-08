import React from 'react';
import { Perfume, Language, TRANSLATIONS } from '../types';

interface PerfumeCardProps {
  perfume: Perfume;
  language: Language;
}

export const PerfumeCard: React.FC<PerfumeCardProps> = ({ perfume, language }) => {
  const t = TRANSLATIONS[language];
  const description = language === 'ar' ? perfume.descriptionAr : perfume.descriptionEn;

  return (
    <div className="group relative bg-white dark:bg-deep-800 border border-gray-200 dark:border-gray-800 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gray-100 dark:bg-gray-900">
        <img
          src={perfume.image}
          alt={perfume.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-2 text-xs uppercase tracking-widest text-gold-500 font-bold">
          {perfume.brand}
        </div>
        <h3 className="mb-2 font-serif text-xl font-bold text-gray-900 dark:text-white">
          {perfume.name}
        </h3>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-400 line-clamp-2 min-h-[40px]">
          {description}
        </p>
        
        {/* Notes */}
        <div className="flex flex-wrap gap-2">
          {perfume.notes.map((note, index) => (
            <span key={index} className="text-[10px] uppercase tracking-wide border border-gray-300 dark:border-gray-700 px-2 py-1 rounded-full text-gray-500 dark:text-gray-400">
              {note}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};