import React, { useState } from 'react';
import { Language, TRANSLATIONS } from '../types';
import { getPerfumeRecommendation } from '../services/geminiService';
import { Sparkles, Send, Loader2 } from 'lucide-react';

interface AISommelierProps {
  language: Language;
}

export const AISommelier: React.FC<AISommelierProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleConsultation = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setResponse(null);
    
    const result = await getPerfumeRecommendation(query, language);
    
    setResponse(result);
    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-200 dark:from-deep-900 dark:to-deep-800 border border-gold-300 dark:border-gold-900 shadow-xl relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-gold-500/10 rounded-full blur-2xl"></div>

      <div className="relative z-10 text-center mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-gold-500/10 rounded-full mb-4">
          <Sparkles className="text-gold-500" size={24} />
        </div>
        <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-3">
          {t.aiSectionTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
          {t.aiSectionDesc}
        </p>
      </div>

      <div className="relative z-10 space-y-6">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.aiInputPlaceholder}
            className="w-full h-32 p-4 bg-white/80 dark:bg-black/40 backdrop-blur-sm border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none resize-none transition-all text-gray-800 dark:text-gray-200"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          />
          <button
            onClick={handleConsultation}
            disabled={isLoading || !query.trim()}
            className="absolute bottom-4 right-4 rtl:left-4 rtl:right-auto bg-gold-500 hover:bg-gold-700 text-white dark:text-deep-900 font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>{language === 'ar' ? 'جاري التحليل...' : 'Thinking...'}</span>
              </>
            ) : (
              <>
                <span>{t.aiSendBtn}</span>
                <Send size={18} className={language === 'ar' ? 'rotate-180' : ''} />
              </>
            )}
          </button>
        </div>

        {response && (
          <div className="animate-fade-in p-6 bg-white/90 dark:bg-deep-800/90 border-l-4 border-gold-500 rounded-r-lg shadow-sm">
            <h4 className="font-serif font-bold text-gold-700 dark:text-gold-300 mb-2">
              {language === 'ar' ? 'اقتراح الخبير:' : 'Sommelier Recommendation:'}
            </h4>
            <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed">
              "{response}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};