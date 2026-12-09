import React from'react';
import { ArrowRight, Package, Check } from'lucide-react';

export const ComboBuilderBanner = ({ onNavigate }) => {
  const comboTiers = [
    {
      id:'pack-2',
      size:'2 Jars',
      title:'Starter Pair Box',
      price:'₹449',
      mrp:'₹549',
      save:'Save 18%',
      jars:'2 × 400g Jars',
      image:'/images/products/combo-2pack-duo.jpg',
      popular: false
    },
    {
      id:'pack-3',
      size:'3 Jars',
      title:'Family Feast Box',
      price:'₹649',
      mrp:'₹799',
      save:'Save 19%',
      jars:'3 × 400g Jars',
      image:'/images/products/combo-3pack-heritage.jpg',
      popular: true
    },
    {
      id:'pack-4',
      size:'4 Jars',
      title:'Royal Crate Box',
      price:'₹849',
      mrp:'₹1,099',
      save:'Save 23%',
      jars:'4 × 400g Jars',
      image:'/images/products/combo-4pack-royal.jpg',
      popular: false
    }
  ];

  return (
    <section id="combo-banner" className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-[#8C5E35] mb-1.5">
              Custom combo packs
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
              Build Your Custom Combo Box
            </h2>
            <p className="text-sm sm:text-base text-[#5A493F] mt-2 max-w-xl">
              Pick any 2, 3, or 4 pickle flavours and save up to 23%
            </p>
          </div>

          <button
            onClick={() => onNavigate('combo-builder')}
            className="self-start md:self-auto bg-[#2D1810] hover:bg-[#3F2318] text-white font-semibold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <span>Build Combo Box</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Combo Pack Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-stretch">
          {comboTiers.map((tier, idx) => (
            <div
              key={idx}
              onClick={() => onNavigate('combo-builder', { preselectedPack: tier.id })}
              className="rounded-2xl p-5 bg-[#FFFDF9] border border-[#E2D6C3] hover:border-[#B45309] transition-colors duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Header Meta */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold bg-[#FAF4E6] text-[#2D1810] border border-[#E2D6C3] px-2.5 py-1 rounded-lg">
                    {tier.size}
                  </span>
                  <span className="text-xs font-medium text-[#1E5631] bg-[#EDF5EF] border border-[#C6DFCD] px-2.5 py-0.5 rounded-lg">
                    {tier.save}
                  </span>
                </div>

                {/* Box Image Preview */}
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#E2D6C3] bg-[#EFE8DD] mb-4">
                  <img
                    src={tier.image}
                    alt={tier.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#1F110B]/85 text-[#FAF4E6] text-xs font-medium px-2.5 py-1 rounded-lg inline-flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span>{tier.jars}</span>
                  </div>
                </div>

                <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#1F110B] group-hover:text-[#9A4707] transition-colors leading-snug">
                  {tier.title}
                </h3>

                {/* Feature Perks */}
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#5A493F]">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                    <span>Mix any Marusthali 400g jars</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                    <span>Free Sheesham wooden spoon</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                    <span>Shockproof gift box packing</span>
                  </li>
                </ul>
              </div>

              {/* Footer Price & Action */}
              <div className="mt-5 pt-4 border-t border-[#E2D6C3] flex items-center justify-between">
                <div className="tabular-nums">
                  <span className="text-xl font-semibold text-[#1F110B]">{tier.price}</span>
                  <span className="text-xs text-[#8C7A6B] line-through ml-2 font-medium">{tier.mrp}</span>
                </div>

                <button
                  type="button"
                  className="bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Build Box</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ComboBuilderBanner;
