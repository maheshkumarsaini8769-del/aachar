import React, { useState } from'react';
import { ArrowRight, Flame, Sparkles, Filter } from'lucide-react';
import { ProductCard } from'../product/ProductCard';
import { products } from'../../data/products';

export const BestsellersSection = ({ onNavigate, onQuickView }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id:'all', label:'All Bestsellers'},
    { id:'mango', label:'Mango'},
    { id:'mirchi', label:'Red & Green Chilli'},
    { id:'garlic', label:'Garlic'},
    { id:'lemon', label:'Lemon'}
  ];

  const filteredProducts = products.filter(p => {
    const isBest = p.isBestseller || p.badge ==='Bestseller'|| p.rating >= 4.7;
    if (activeCategory ==='all') return isBest;
    if (activeCategory ==='mirchi') return isBest && (p.category ==='red-mirch'|| p.category ==='green-mirch');
    if (activeCategory ==='lemon') return isBest && p.category ==='nimbu';
    return isBest && p.category === activeCategory;
  }).slice(0, 8);

  return (
    <section id="bestsellers" className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-sm font-medium text-[#8C5E35] mb-1.5">
              Customer Favorites
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
              Bestselling Homemade Pickles
            </h2>
            <p className="text-sm sm:text-base text-[#5A493F] mt-2 max-w-xl">
              Hand-picked, sun-cured in small batches, and loved in homes across India.
            </p>
          </div>

          <button
            onClick={() => onNavigate('all-products')}
            className="flex items-center gap-2 text-sm sm:text-base font-semibold text-[#1E5631] hover:underline self-start md:self-auto cursor-pointer"
          >
            <span>See all pickles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Filter Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
          {categories.map(c => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors border whitespace-nowrap cursor-pointer ${
                activeCategory === c.id
                  ?'bg-[#2D1810] text-white border-[#2D1810]'
                  :'bg-[#FFFDF9] text-[#2D1810] border-[#E2D6C3] hover:bg-[#FAF4E6]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onNavigate={onNavigate}
              onQuickView={onQuickView}
            />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 text-center sm:hidden">
          <button
            onClick={() => onNavigate('all-products')}
            className="w-full py-3 bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] font-semibold text-sm rounded-xl transition-colors inline-flex items-center justify-center gap-2"
          >
            <span>View all pickles</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
