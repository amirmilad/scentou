import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10 w-auto" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Geometric Lotus Logo - Refined to match the brand image */}
      <svg
        viewBox="0 0 100 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto text-gold-500"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Central Diamond */}
        <path d="M50 10 L75 35 L50 60 L25 35 Z" />
        
        {/* Left Leaf/Wing */}
        <path d="M25 35 C10 35 5 60 25 75 C35 82 50 85 50 85" />
        
        {/* Right Leaf/Wing */}
        <path d="M75 35 C90 35 95 60 75 75 C65 82 50 85 50 85" />
        
        {/* Vertical Stem connecting diamond to base */}
        <path d="M50 60 L50 85" />
      </svg>
      
      <span className="font-sans text-2xl font-bold text-gold-500 tracking-[0.15em] leading-none uppercase">
        SCENTOU
      </span>
    </div>
  );
};