import React from'react';
import { ShieldCheck, Heart, Sun, Award, CheckCircle2, Sparkles, Users, Flame, Leaf } from'lucide-react';

export const WhyChooseUs = () => {
  const pillars = [
    {
      icon: Leaf,
      tag:'First-press oil',
      title:'Cold-Pressed Mustard Oil',
      desc:'Only first-press virgin mustard oil (Kachi Ghani). Zero refined palm oil, zero chemical fillers—authentic pungent aroma and natural solar preservation.',
      ours:'Marusthali: 100% Kachi Ghani Oil',
      market:'Market: Refined Palm Oil & Fillers'
    },
    {
      icon: Sun,
      tag:'21–40 days solar',
      title:'Natural Sun-Cooking',
      desc:'Slow-cured in traditional ceramic barnis under the warm Rajasthan sun for 21 to 40 days, allowing authentic enzymes and spices to age naturally.',
      ours:'Marusthali: 30-Day Solar Fermented',
      market:'Market: 2-Hour Chemical Acid Boil'
    },
    {
      icon: Users,
      tag:'Sikar kitchen',
      title:'Women Artisan Empowered',
      desc:'Every jar is handcrafted by skilled local women in Sikar, Rajasthan, preserving traditional recipes and supporting livelihoods.',
      ours:'Marusthali: Handcrafted in Small Batches',
      market:'Market: Mass Factory Processing'
    },
    {
      icon: ShieldCheck,
      tag:'No chemicals',
      title:'Pure & Vegetarian',
      desc:'Free from sodium benzoate, synthetic vinegar (acetic acid), and artificial food colors. Naturally preserved with rock salt and mustard seeds.',
      ours:'Marusthali: Natural Mineral Shelf-Life',
      market:'Market: Synthetic Benzoates & Acids'
    }
  ];

  return (
    <section id="why-choose-us" className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-12 space-y-2">
          <p className="text-sm font-medium text-[#8C5E35]">
            Pure Craftsmanship
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
            Why Families Trust Marusthali Achar
          </h2>

          <p className="text-sm sm:text-base text-[#5A493F] max-w-2xl mx-auto leading-relaxed">
            In an era of chemical vinegars and artificial food colors, we stay true to traditional home preparation—slow solar fermentation in ceramic jars and cold-pressed mustard oil.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left mb-10">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#E2D6C3] hover:border-[#B45309] transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF4E6] border border-[#E2D6C3] flex items-center justify-center text-[#8C5E35]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-[#5A493F] bg-[#FAF4E6] border border-[#E2D6C3] px-2.5 py-0.5 rounded-lg">
                      {pillar.tag}
                    </span>
                  </div>

                  <h3 className="font-serif font-semibold text-lg text-[#1F110B] mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-[#5A493F] leading-relaxed mb-5">
                    {pillar.desc}
                  </p>
                </div>

                {/* Comparison Footer */}
                <div className="pt-3 border-t border-[#E2D6C3] text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-[#1E5631]">
                    <CheckCircle2 className="w-4 h-4 text-[#1E5631] shrink-0" />
                    <span>{pillar.ours}</span>
                  </div>
                  <div className="text-xs text-[#8C7A6B] line-through pl-5">
                    {pillar.market}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Heritage Stats Bar */}
        <div className="bg-[#2D1810] rounded-2xl p-6 sm:p-8 text-[#FAF4E6] border border-[#4A2B1E] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-semibold text-[#F5A623] tabular-nums">37</span>
            <p className="text-xs sm:text-sm font-medium text-[#FAF4E6]">Pure Pickle Recipes</p>
            <span className="text-xs text-[#C7B5A5]">Traditional Pickles Only</span>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-semibold text-[#F5A623]">Sun-Aged</span>
            <p className="text-xs sm:text-sm font-medium text-[#FAF4E6]">Natural Sun Curing</p>
            <span className="text-xs text-[#C7B5A5]">Real Ceramic Jars</span>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-semibold text-[#F5A623]">Sikar</span>
            <p className="text-xs sm:text-sm font-medium text-[#FAF4E6]">Rajasthan Kitchen</p>
            <span className="text-xs text-[#C7B5A5]">Handcrafted Small Batches</span>
          </div>

          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-semibold text-[#F5A623] tabular-nums">0%</span>
            <p className="text-xs sm:text-sm font-medium text-[#FAF4E6]">Artificial Preservatives</p>
            <span className="text-xs text-[#C7B5A5]">Pure Mustard Oil &amp; Spices</span>
          </div>
        </div>

      </div>
    </section>
  );
};
