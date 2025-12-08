import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10 w-auto" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto text-gold-500"
      >
        {/* Abstract Perfume Bottle Shape */}
        <path d="M30 40 L30 90 Q30 95 35 95 L65 95 Q70 95 70 90 L70 40 Z" stroke="currentColor" strokeWidth="3" />
        <path d="M35 40 L35 30 Q35 25 40 25 L60 25 Q65 25 65 30 L65 40" stroke="currentColor" strokeWidth="3" />
        <rect x="42" y="15" width="16" height="10" rx="2" fill="currentColor" />
        {/* Luxury flourish */}
        <path d="M50 55 Q30 55 35 75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M50 55 Q70 55 65 75" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
      </svg>
      <div className="flex flex-col">
        <span className="font-serif text-2xl tracking-widest font-bold text-gray-900 dark:text-white leading-none">
          SCENTO<span className="text-gold-500">U</span>
        </span>
        <span className="text-[0.6rem] uppercase tracking-[0.3em] text-gray-500 dark:text-gray-400 text-center">
          Parfumerie
        </span>
      </div>
    </div>
  );
};