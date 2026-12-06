import React from 'react';
import { Perfume, Language, TRANSLATIONS } from '../types';

interface PerfumeCardProps {
  perfume: Perfume;
  language: Language;
}

export const PerfumeCard: React.FC<PerfumeCardProps> = ({ perfume, language }) => {
  const t = TRANSLATIONS[language];
  const description = language === 'ar' ? perfume.descriptionAr : perfume.descriptionEn;

  const categoryLabel =
    perfume.category === 'Men'
      ? t.categoryMen
      : perfume.category === 'Women'
      ? t.categoryWomen
      : t.categoryUnisex;

  return (
    <article className="group flex flex-col justify-between bg-white dark:bg-deep-800 border border-gray-200 dark:border-gray-800 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-xl">
      <div>
        {/* Brand & Category Metadata */}
        <div className="flex items-center justify-between gap-3 mb-3 text-xs tracking-wider">
          <span className="uppercase text-gold-700 dark:text-gold-300 font-bold truncate">
            {perfume.brand}
          </span>
          <span className="text-gray-500 dark:text-gray-400 shrink-0">
            {categoryLabel}
          </span>
        </div>

        {/* Perfume Name */}
        <h3 className="font-serif text-xl font-bold text-gray-900 dark:text-white leading-snug">
          {perfume.name}
        </h3>

        {/* Subtle Hairline Accent */}
        <div className="w-10 h-px bg-gold-500/70 my-3 transition-all duration-200 group-hover:w-16" />

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed min-h-[44px]">
          {description}
        </p>
      </div>

      {/* Scent Notes */}
      <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70">
        <div className="text-xs text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {t.notesLabel}:
          </span>
          {perfume.notes.map((note, index) => (
            <React.Fragment key={note}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <span>{note}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </article>
  );
};