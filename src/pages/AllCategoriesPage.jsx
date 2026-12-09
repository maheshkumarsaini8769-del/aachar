import React, { useState } from 'react';
import { categories } from '../data/categories';
import { ArrowRight, ChevronLeft } from 'lucide-react';

const REAL_CAT_IMAGES = {
  mango: '/images/categories/real/mango.jpg',
  nimbu: '/images/categories/real/nimbu.jpg',
  'red-mirch': '/images/categories/real/red-mirch.jpg',
  'green-mirch': '/images/categories/real/green-mirch.jpg',
  mix: '/images/categories/real/mixed.jpg',
  garlic: '/images/categories/real/garlic.jpg',
  methi: '/images/categories/real/methi.jpg',
  heritage: '/images/categories/real/heritage.jpg',
  jain: '/images/categories/real/jain.jpg',
  festive: '/images/categories/real/festive.jpg',
};

export const AllCategoriesPage = ({ onNavigate }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const realCategories = categories.filter((c) => c.id !== 'all');

  const allCategoryCards = [
    ...realCategories,
    {
      id: 'combo-builder',
      slug: 'combo-builder',
      name: 'Custom Gift Combos',
      count: 4,
      image: '/images/products/combo-3pack-heritage.jpg',
      isCustomCombo: true,
    },
  ];

  const jainFriendlyCategoryIds = ['jain', 'mango', 'nimbu', 'methi', 'heritage', 'red-mirch'];

  const filteredCategories =
    selectedFilter === 'all'
      ? allCategoryCards
      : selectedFilter === 'jain'
      ? allCategoryCards.filter((c) => jainFriendlyCategoryIds.includes(c.id))
      : selectedFilter === 'pickles'
      ? allCategoryCards.filter((c) => c.id !== 'festive' && c.id !== 'combo-builder')
      : selectedFilter === 'gifts'
      ? allCategoryCards.filter((c) => c.id === 'festive' || c.id === 'combo-builder')
      : allCategoryCards;

  const handleCardClick = (cat) => {
    if (cat.isCustomCombo || cat.id === 'combo-builder') {
      onNavigate('combo-builder');
    } else if (cat.id === 'festive') {
      onNavigate('festive');
    } else {
      onNavigate('category', { categoryId: cat.id });
    }
  };

  return (
    <div className="bg-white min-h-screen py-5 pb-28">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Breadcrumb & Title */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-1 text-[#1F110B] hover:text-[#B45309] font-semibold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Home</span>
            </button>
            <span>/</span>
            <span className="text-[#B45309] font-semibold">Categories</span>
          </div>

          <button
            onClick={() => onNavigate('all-products')}
            className="flex items-center gap-1 text-xs font-semibold text-[#1F110B] hover:text-[#B45309] cursor-pointer"
          >
            <span>All Pickles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Compact Title & Filter Chips */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F110B]">
            Categories
          </h1>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {[
              { id: 'all', label: `All (${allCategoryCards.length})` },
              { id: 'pickles', label: 'Pickles' },
              { id: 'jain', label: 'Jain Special' },
              { id: 'gifts', label: 'Gift Combos' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedFilter === tab.id
                    ? 'bg-[#1F110B] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredCategories.map((cat) => {
            const imgSrc = REAL_CAT_IMAGES[cat.id] || cat.image || cat.bannerImage;
            return (
              <div
                key={cat.id}
                onClick={() => handleCardClick(cat)}
                className="group bg-white rounded-2xl border border-gray-200 hover:border-[#B45309] overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img
                    src={imgSrc}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                <div className="p-3 sm:p-4 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-xs sm:text-sm text-[#1F110B] truncate group-hover:text-[#B45309] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {cat.count} {cat.count === 1 ? 'variety' : 'varieties'}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#B45309] shrink-0 transition-colors" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AllCategoriesPage;
