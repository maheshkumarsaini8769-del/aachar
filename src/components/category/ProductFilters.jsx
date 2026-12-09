import React from'react';
import { RotateCcw, Filter } from'lucide-react';
import { categories } from'../../data/categories';
import { products } from'../../data/products';

export const ProductFilters = ({
  selectedCategories,
  setSelectedCategories,
  minPrice = 0,
  setMinPrice,
  maxPrice = 1500,
  setMaxPrice,
  selectedSizes,
  setSelectedSizes,
  selectedSpices,
  setSelectedSpices,
  selectedAvailability,
  setSelectedAvailability,
  onReset
}) => {
  const handleMinChange = (val) => {
    const num = Math.max(0, Math.min(Number(val) || 0, maxPrice - 50));
    setMinPrice(num);
  };

  const handleMaxChange = (val) => {
    const num = Math.min(1500, Math.max(Number(val) || 0, minPrice + 50));
    setMaxPrice(num);
  };

  const handleCatToggle = (id) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(c => c !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  const handleSizeToggle = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleSpiceToggle = (spice) => {
    if (selectedSpices.includes(spice)) {
      setSelectedSpices(selectedSpices.filter(s => s !== spice));
    } else {
      setSelectedSpices([...selectedSpices, spice]);
    }
  };

  const availableCats = categories.filter(c => c.id !=='all');

  return (
    <div className="bg-white p-5 rounded-2xl border border-brand-border space-y-6 shadow-xs">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-border">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-green" />
          <h3 className="font-serif font-bold text-base text-brand-brown">
            Filters
          </h3>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-brand-brownMuted hover:text-brand-red font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          title="Reset all filters"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Price Range Section (Min to Max + Quick Presets) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <h4 className="font-bold text-brand-brown uppercase tracking-wider">
            Price Range
          </h4>
          <span className="font-extrabold text-brand-green bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            ₹{minPrice} – ₹{maxPrice}
          </span>
        </div>

        {/* Custom Min & Max Price Number Inputs */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-1.5">
            <label className="block text-[10px] font-semibold text-gray-500">
              Min (₹)
            </label>
            <input
              type="number"
              min="0"
              max={maxPrice - 50}
              step="50"
              value={minPrice}
              onChange={(e) => handleMinChange(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-[#1F110B] focus:outline-none mt-0.5"
            />
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-1.5">
            <label className="block text-[10px] font-semibold text-gray-500">
              Max (₹)
            </label>
            <input
              type="number"
              min={minPrice + 50}
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => handleMaxChange(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-[#1F110B] focus:outline-none mt-0.5"
            />
          </div>
        </div>

        {/* Dual Sliders for Min & Max Adjustment */}
        <div className="space-y-2 pt-1">
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-medium text-gray-500">
              <span>Min: ₹{minPrice}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1400"
              step="50"
              value={minPrice}
              onChange={(e) => handleMinChange(e.target.value)}
              className="w-full accent-brand-green cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-medium text-gray-500">
              <span>Max: ₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max="1500"
              step="50"
              value={maxPrice}
              onChange={(e) => handleMaxChange(e.target.value)}
              className="w-full accent-brand-green cursor-pointer h-1.5 bg-gray-200 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2.5 pt-4 border-t border-gray-100">
        <h4 className="font-bold text-xs text-[#1F110B] uppercase tracking-wider">
          Category
        </h4>
        <div className="space-y-2">
          {availableCats.map(cat => (
            <label
              key={cat.id}
              className="flex items-center justify-between text-xs text-[#1F110B] cursor-pointer hover:text-brand-green group"
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() => handleCatToggle(cat.id)}
                  className="rounded border-gray-300 text-brand-green focus:ring-brand-green w-3.5 h-3.5"
                />
                <span>{cat.name}</span>
              </div>
              <span className="text-[10px] text-gray-400">
                ({cat.count})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Pack Size */}
      <div className="space-y-2.5 pt-4 border-t border-gray-100">
        <h4 className="font-bold text-xs text-[#1F110B] uppercase tracking-wider">
          Pack Size
        </h4>
        <div className="space-y-2">
          {['250 g','500 g','1 kg'].map(size => (
            <label
              key={size}
              className="flex items-center gap-2 text-xs text-[#1F110B] cursor-pointer hover:text-brand-green"
            >
              <input
                type="checkbox"
                checked={selectedSizes.includes(size)}
                onChange={() => handleSizeToggle(size)}
                className="rounded border-gray-300 text-brand-green focus:ring-brand-green w-3.5 h-3.5"
              />
              <span>{size}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Spice Level */}
      <div className="space-y-2.5 pt-4 border-t border-gray-100">
        <h4 className="font-bold text-xs text-[#1F110B] uppercase tracking-wider">
          Spice Level
        </h4>
        <div className="space-y-2">
          {['Mild', 'Medium', 'Spicy'].map((level) => (
            <label
              key={level}
              className="flex items-center gap-2 text-xs text-[#1F110B] cursor-pointer hover:text-brand-green"
            >
              <input
                type="checkbox"
                checked={selectedSpices.includes(level)}
                onChange={() => handleSpiceToggle(level)}
                className="rounded border-gray-300 text-brand-green focus:ring-brand-green w-3.5 h-3.5"
              />
              <span>{level}</span>
            </label>
          ))}
        </div>
      </div>

    </div>
  );
};
