import React from'react';
import { ChevronRight, Leaf, Sparkles, ShieldCheck } from'lucide-react';

export const CategoryHero = ({ category, onNavigate }) => {
  return (
    <div className="relative bg-white border-b border-gray-100 overflow-hidden min-h-[210px] sm:min-h-[240px] flex items-center">
      
      {/* Background Banner with Strong Left White Overlay for Maximum Text Readability */}
      <div className="absolute inset-0 z-0">
        <img
          src={category.bannerImage ||'/images/banners/hero-master-banner.jpg'}
          alt={category.name}
          className="w-full h-full object-cover object-right md:object-center select-none"
        />
        <div 
          className="absolute inset-0"
          style={{
            background:'linear-gradient(90deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.94) 50%, rgba(255,255,255,0.72) 75%, rgba(255,255,255,0.3) 100%)'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
      </div>

      <div className="max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 relative z-10">
        
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#2D1810] mb-3 font-bold">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B45309] transition-colors cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#4A3B32]" />
          <button onClick={() => onNavigate('all-products')} className="hover:text-[#B45309] transition-colors cursor-pointer">
            All Pickles
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#4A3B32]" />
          <span className="text-[#B45309] font-extrabold">{category.name}</span>
        </nav>

        {/* Content Showcase */}
        <div className="max-w-2xl space-y-2.5">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-[#1F110B] tracking-tight leading-tight">
            {category.name}
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-[#4A3B32] font-medium leading-relaxed max-w-xl">
            {category.description}
          </p>
        </div>

      </div>
    </div>
  );
};
