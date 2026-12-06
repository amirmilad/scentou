
import React, { useState, useEffect } from 'react';
import { Logo } from './components/Logo';
import { PerfumeCard } from './components/PerfumeCard';
import { AISommelier } from './components/AISommelier';
import { Testimonials } from './components/Testimonials';
import { WishOrderForm } from './components/WishOrderForm';
import { MOCK_PERFUMES } from './constants';
import { Language, TRANSLATIONS } from './types';
import { Moon, Sun, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [language, setLanguage] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Men' | 'Women' | 'Unisex'>('All');

  // Handle HTML dir attribute, bilingual SEO title/description, and canonical URL
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;

    const seoTitle =
      language === 'ar'
        ? 'ScenToU – عطور عالمية فاخرة واطلب ما تتمناه'
        : 'ScenToU – Luxury Perfumes & Bespoke Scent Discovery';
    const seoDescription =
      language === 'ar'
        ? 'اكتشف أرقى العطور العالمية الفاخرة على ScenToU، اطلب أي عطر تتمناه الآن، واستشر الخبير الذكي لاختيار عطرك المثالي.'
        : 'Discover curated global luxury perfumes, request any fragrance you wish for, and consult our AI Sommelier at ScenToU today.';

    document.title = seoTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seoDescription);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seoTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seoDescription);

    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);
  }, [language]);

  // Handle Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Scroll Effect for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = TRANSLATIONS[language];

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans ${language === 'ar' ? 'font-arabic' : ''}`}>
      
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-deep-900/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Logo className="h-10 md:h-12" />
          
          <div className="flex items-center gap-6">
            <a href="#wish-order" className="hidden md:block text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-gold-500 transition-colors uppercase tracking-wider whitespace-nowrap shrink-0">
              {t.navWishOrder}
            </a>
            <a href="#reviews" className="hidden md:block text-sm font-bold text-gray-800 dark:text-gray-200 hover:text-gold-500 transition-colors uppercase tracking-wider whitespace-nowrap shrink-0">
              {t.navReviews}
            </a>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-gold-500 transition-colors"
            >
              <Globe size={18} />
              <span className="hidden md:inline">{t.languageName}</span>
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-800 dark:text-gold-500 transition-colors"
              aria-label={t.toggleTheme}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay - Using a highly reliable luxury background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Perfume"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-50 dark:to-deep-900" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center text-white mt-16">
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 animate-slide-up leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-lg md:text-2xl font-light text-gray-200 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {t.heroSubtitle}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <a
              href="#collection"
              className="px-8 py-3 bg-gold-500 text-deep-900 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 w-full md:w-auto text-center"
            >
              {t.exploreBtn}
            </a>
            <a
              href="#reviews"
              className="px-8 py-3 border border-white text-white font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 w-full md:w-auto text-center"
            >
              {t.navReviews}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
      {/* Wish Order Section */}
      <section id="wish-order" className="py-20 px-6 bg-white dark:bg-deep-900 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="container mx-auto">
          <WishOrderForm language={language} />
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="py-20 px-6 bg-gray-50 dark:bg-deep-900 transition-colors duration-300">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="text-gold-500 uppercase tracking-[0.2em] text-sm font-bold block mb-2">ScenToU Exclusive</span>
            <h2 className="font-serif text-4xl font-bold text-gray-900 dark:text-white">
              {t.featuredTitle}
            </h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6" />
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {(['All', 'Unisex', 'Women', 'Men'] as const).map((category) => {
              const label =
                category === 'All'
                  ? t.categoryAll
                  : category === 'Men'
                  ? t.categoryMen
                  : category === 'Women'
                  ? t.categoryWomen
                  : t.categoryUnisex;
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-200 border ${
                    isActive
                      ? 'bg-gold-500 text-deep-900 border-gold-500'
                      : 'bg-transparent text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-700 hover:border-gold-500 hover:text-gold-700 dark:hover:text-gold-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PERFUMES.filter(
              (perfume) => selectedCategory === 'All' || perfume.category === selectedCategory
            ).map((perfume) => (
              <PerfumeCard key={perfume.id} perfume={perfume} language={language} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-20 px-6 bg-gray-100 dark:bg-deep-800/50 transition-colors duration-300">
        <div className="container mx-auto">
          <Testimonials language={language} />
        </div>
      </section>

      {/* AI Sommelier Section */}
      <section id="ai-concierge" className="py-24 px-6 relative bg-white dark:bg-black transition-colors duration-300">
        <div className="container mx-auto relative z-10">
          <AISommelier language={language} />
        </div>
        
        {/* Abstract Background for AI Section */}
        <div className="absolute top-0 left-0 w-full h-full opacity-30 dark:opacity-10 pointer-events-none overflow-hidden">
             <div className="absolute -left-20 top-20 w-96 h-96 bg-gold-300 rounded-full blur-3xl mix-blend-multiply filter opacity-20"></div>
             <div className="absolute right-0 bottom-0 w-96 h-96 bg-purple-300 rounded-full blur-3xl mix-blend-multiply filter opacity-20"></div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 dark:bg-deep-800 pt-16 pb-8 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-6 text-center">
          <div className="mb-8">
             <Logo className="h-12 mx-auto justify-center" />
          </div>
          <div className="flex justify-center gap-8 mb-8 text-sm text-gray-600 dark:text-gray-400">
             <a href="#" className="hover:text-gold-500 transition-colors">Instagram</a>
             <a href="#" className="hover:text-gold-500 transition-colors">Twitter</a>
             <a href="https://www.facebook.com/ScentToU" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors">Facebook</a>
          </div>
          <p className="text-gray-500 dark:text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} {t.footerRights}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
