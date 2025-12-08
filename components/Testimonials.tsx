
import React from 'react';
import { Language, TRANSLATIONS, Review } from '../types';
import { Star, Users, ExternalLink } from 'lucide-react';
import { MOCK_REVIEWS } from '../constants';

interface TestimonialsProps {
  language: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="w-full">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {t.reviewsTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t.reviewsSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {MOCK_REVIEWS.map((review) => (
          <div key={review.id} className="bg-white dark:bg-deep-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 relative">
            <div className="flex text-gold-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < review.rating ? "currentColor" : "none"}
                  className={i < review.rating ? "" : "text-gray-300 dark:text-gray-600"}
                />
              ))}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-6 italic min-h-[80px]">
              "{language === 'ar' ? review.commentAr : review.commentEn}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-100 dark:bg-gold-900 flex items-center justify-center text-gold-700 dark:text-gold-300 font-bold">
                {review.name.charAt(0)}
              </div>
              <span className="font-bold text-gray-900 dark:text-white">{review.name}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <a
          href="https://www.facebook.com/groups/1314668089443119"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-[#1877F2] hover:bg-[#1559B2] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl"
        >
          <Users size={24} />
          <span>{t.joinCommunityBtn}</span>
          <ExternalLink size={18} className="opacity-70 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </div>
  );
};
