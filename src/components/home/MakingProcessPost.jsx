import React, { useState } from'react';
import { 
  Sun, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ShieldCheck, 
  Heart, 
  Flame, 
  Clock, 
  Award,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ZoomIn,
  X,
  Users,
  Package,
  ShoppingBag
} from'lucide-react';

const PROCESS_STEPS = [
  {
    step: 1,
    day:'Day 01',
    phase:'Harvest & Produce Selection',
    title:'1. Handpicked Farm Produce & Washing',
    subtitle:'Direct Farm Harvest • Twice Hand-Washed in Well Water',
    desc:'We select only plump Ramkela raw mangoes, thin-skinned Kagzi lemons, and fresh whole red chillies from local family orchards. Every single fruit is inspected by hand, washed twice in clean well-water, and gently towel-dried.',
    highlight:'100% Grade-A Raw Produce',
    icon:'',
    image:'/images/process/step-1-harvest.jpg',
    artisanQuote:'We hand-sort every mango individually. Any blemished fruit is removed instantly to ensure supreme quality in every jar.',
    artisanName:'Shanti Devi & Sikar Artisans',
    artisanRole:'Master Produce Selector • Sikar'
  },
  {
    step: 2,
    day:'Day 02 - 03',
    phase:'Solar Sun-Drying on Terracotta Rooftops',
    title:'2. Solar Sun-Drying on Terracotta Rooftops',
    subtitle:'Natural Moisture Evaporation Under 45°C Rajasthan Sun',
    desc:'After meticulous hand-cutting, the mangoes and chillies are spread across clean white cotton sheets under the warm Rajasthan sun for 48 hours. This traditional solar technique eliminates surface moisture, preserving natural crunch for over two years without chemicals.',
    highlight:'Zero Electric Dehydrators',
    icon:'',
    image:'/images/process/step-2-sun-drying.jpg',
    artisanQuote:'Sun-drying is the most critical step. Pure solar warmth preserves the crunch naturally without needing artificial preservatives.',
    artisanName:'Kamla Bai',
    artisanRole:'Solar Curing Elder • Shekhawati'
  },
  {
    step: 3,
    day:'Day 04',
    phase:'Stone-Ground Spices & Virgin Mustard Oil',
    title:'3. Stone-Ground Spices & Cold-Pressed Mustard Oil',
    subtitle:'First-Press Cold Mustard Oil • Hand-Pounded Spices',
    desc:'Pure whole spices—thick fennel seeds, yellow mustard, roasted fenugreek, rock salt, and aromatic hing. First-press cold mustard oil is gently tempered in traditional brass vessels and hand-mixed to coat every single slice evenly.',
    highlight:'Pure Cold-Pressed Mustard Oil',
    icon:'',
    image:'/images/process/step-3-spices-oil.jpg',
    artisanQuote:'Stone-ground spices and pungent cold-pressed mustard oil are the true soul and heartbeat of our village pickle tradition.',
    artisanName:'Bhanwari Devi',
    artisanRole:'Spice Master Craftsman'
  },
  {
    step: 4,
    day:'Day 05 - 25',
    phase:'Ceramic Jar Solar Maturation',
    title:'4. Slow Fermentation in Glazed Ceramic Barnis',
    subtitle:'21 Days of Solar Aging • Probiotic Gut Friendly',
    desc:'Pickle mixtures are packed into thick glazed ceramic barnis (martsban) tied with breathable cotton muslin cloth. For 21 consecutive days, jars absorb natural desert sun heat, allowing beneficial live enzymes and rich flavor to mature slowly.',
    highlight:'Glazed Ceramic Barnis Only',
    icon:'',
    image:'/images/process/step-4-ceramic-barni.jpg',
    artisanQuote:'Plastic kills pickle fermentation. Glazed earthen ceramic barnis are the secret why our grandmother’s achar tasted unforgettable.',
    artisanName:'Kailash Kanwar',
    artisanRole:'Fermentation Supervisor'
  },
  {
    step: 5,
    day:'Day 30',
    phase:'Pure Glass Jar Packaging',
    title:'5. Hand-Inspected Glass Jar Packaging',
    subtitle:'0% Synthetic Vinegar • 0% Sodium Benzoate • Sealed Fresh',
    desc:'Matured pickles are filled into sterilized, food-grade glass jars. Completely free from synthetic acetic acid and chemical preservatives. A top seal of cold-pressed oil preserves pristine freshness for months.',
    highlight:'Zero Chemicals Guaranteed',
    icon:'',
    image:'/images/process/step-5-glass-packing.jpg',
    artisanQuote:'Zero plastic, zero synthetic vinegar. Sealed in clear glass jars to bring authentic home taste straight to your dining table.',
    artisanName:'Pooja Saini',
    artisanRole:'Quality & Packaging Lead'
  }
];

export const MakingProcessPost = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);
  const touchStartX = React.useRef(null);

  const currentStep = PROCESS_STEPS[activeStep];

  const handleTouchStart = (e) => {
    if (e.targetTouches.length === 1) {
      touchStartX.current = e.targetTouches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || !e.changedTouches.length) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveStep(prev => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0));
      } else {
        setActiveStep(prev => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1));
      }
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveStep(prev => (prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveStep(prev => (prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight leading-tight">
            How Is Marusthali Achar&apos;s Authentic Homemade Pickle Handcrafted?
          </h2>

          <p className="text-sm sm:text-base text-[#5A493F] leading-relaxed max-w-2xl mx-auto">
            Authentic pickles are never made in factory machines — they are born in the warm desert sunshine, steeped in pure cold-pressed mustard oil, and perfected by decades of culinary wisdom.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE VIEW (< lg): 5-CIRCLE STEP SWITCHER + SINGLE DETAIL CARD (NO SCROLL) */}
        {/* ========================================================================= */}
        <div className="lg:hidden mb-6">
          <div className="bg-[#FFFDF9] rounded-2xl border border-[#E2D6C3] p-3 space-y-2.5">
            
            {/* 5 Circular Step Buttons (Finger Scrollable) */}
            <div className="relative flex items-start justify-between gap-1.5 px-0.5 pt-0.5 overflow-x-auto no-scrollbar touch-pan-x">
              {PROCESS_STEPS.map((s, idx) => {
                const isSelected = activeStep === idx;
                const shortLabels = ['Harvest', 'Sun-Dry', 'Spices', 'Barnis', 'Packing'];
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className="relative z-10 flex flex-col items-center gap-1 cursor-pointer focus:outline-none min-w-[58px] shrink-0"
                  >
                    <div
                      className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-colors flex items-center justify-center ${
                        isSelected
                          ? 'border-[#B45309] ring-2 ring-[#F5A623]/40 bg-[#2D1810]'
                          : 'border-[#D8CBB8] bg-[#FAF4E6]'
                      }`}
                    >
                      <img
                        src={s.image}
                        alt={shortLabels[idx]}
                        className={`w-full h-full object-cover ${isSelected ? 'opacity-100' : 'opacity-75'}`}
                      />
                    </div>
                    <span
                      className={`text-[10.5px] leading-tight tabular-nums whitespace-nowrap ${
                        isSelected
                          ? 'font-semibold text-[#9A4707]'
                          : 'font-medium text-[#5A493F]'
                      }`}
                    >
                      {s.step}. {shortLabels[idx]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Details (Swipeable with finger) */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="pt-2.5 border-t border-[#E2D6C3] space-y-2.5 touch-pan-y"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif font-semibold text-sm text-[#1F110B] leading-snug">
                  {currentStep.title}
                </h3>
                <span className="shrink-0 text-[10px] font-medium text-[#8C5E35] bg-[#FAF4E6] px-2 py-0.5 rounded border border-[#E2D6C3] tabular-nums">
                  {currentStep.day}
                </span>
              </div>

              {/* Step Photo with click-to-zoom */}
              <div 
                onClick={() => setLightboxImage(currentStep)}
                className="relative h-40 w-full rounded-xl overflow-hidden border border-[#E2D6C3] bg-[#FAF4E6] cursor-pointer"
              >
                <img
                  src={currentStep.image}
                  alt={currentStep.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-md text-xs">
                  <ZoomIn className="w-3.5 h-3.5" />
                </div>
                <div className="absolute bottom-2 left-2 bg-[#F5A623] text-[#1F110B] text-[10px] font-medium px-2 py-0.5 rounded">
                  {currentStep.phase}
                </div>
              </div>

              {/* Subtitle & Description */}
              <div>
                <p className="text-[11.5px] font-semibold text-[#1E5631] mb-0.5">
                  {currentStep.subtitle}
                </p>
                <p className="text-[11.5px] text-[#5A493F] leading-snug">
                  {currentStep.desc}
                </p>
              </div>

              {/* Compact Artisan Quote Box */}
              <div className="p-2.5 rounded-lg bg-[#FAF4E6] border border-[#E2D6C3] text-[11px]">
                <p className="font-serif text-[#1F110B] leading-snug">
                  &ldquo;{currentStep.artisanQuote}&rdquo;
                </p>
                <span className="block text-[10px] font-medium text-[#5A493F] mt-1">
                  — {currentStep.artisanName} ({currentStep.artisanRole})
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP VIEW (lg+): CLEAN LAPTOP SIDE-BY-SIDE SHOWCASE */}
        {/* ========================================================================= */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-start mb-10">
          
          {/* Left Visual Story Showcase Card (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-gray-200 shadow-xs space-y-4">
            
            {/* Step Counter Top Bar (No green dot) */}
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-100 text-xs">
              <span className="font-semibold text-[#1F110B] tabular-nums">
                Step {currentStep.step} of 5
              </span>
              <span className="font-mono text-[#8C5E35] bg-[#FAF4E6] border border-[#E2D6C3] px-2.5 py-0.5 rounded-md text-xs font-medium tabular-nums">
                {currentStep.day}
              </span>
            </div>

            {/* DYNAMIC SIDE IMAGE */}
            <div 
              onClick={() => setLightboxImage(currentStep)}
              className="relative aspect-[16/10] rounded-xl overflow-hidden border border-gray-200 bg-gray-50 cursor-pointer group"
              title="Click to enlarge photo"
            >
              <img 
                key={currentStep.step}
                src={currentStep.image} 
                alt={currentStep.title} 
                className="w-full h-full object-cover"
              />
              
              {/* Click to Zoom Pill */}
              <div className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 backdrop-blur-md text-white p-1.5 rounded-lg border border-white/15 opacity-90 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Step Navigation Arrows on Image */}
              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md border border-white/15 transition-colors opacity-80 group-hover:opacity-100 cursor-pointer"
                title="Previous step"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md border border-white/15 transition-colors opacity-80 group-hover:opacity-100 cursor-pointer"
                title="Next step"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 left-3">
                <span className="text-[11px] font-semibold bg-[#F5A623] text-[#1F110B] px-2.5 py-1 rounded-md shadow-xs">
                  {currentStep.phase}
                </span>
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-lg text-[#1F110B] leading-snug">
                {currentStep.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {currentStep.desc}
              </p>
            </div>

            {/* Clean Artisan Quote (No green icon) */}
            <div className="p-3.5 rounded-xl bg-[#FAF4E6]/70 border border-[#E2D6C3] space-y-1.5">
              <p className="font-serif text-xs sm:text-sm text-[#1F110B] leading-relaxed">
                &ldquo;{currentStep.artisanQuote}&rdquo;
              </p>
              <div className="text-[11px] text-[#5A493F]">
                <span className="font-semibold text-[#1F110B]">{currentStep.artisanName}</span>
                <span> • {currentStep.artisanRole}</span>
              </div>
            </div>

          </div>

          {/* Right Compact 5-Step Selector List (6 cols) */}
          <div className="lg:col-span-6 space-y-2.5">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isActive
                      ? 'bg-[#FFFDF9] border-[#B45309] shadow-sm'
                      : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50'
                  }`}
                >
                  {/* Step Thumbnail */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-gray-200 shrink-0 bg-gray-50">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Step Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded tabular-nums ${
                        isActive
                          ? 'bg-[#2D1810] text-[#F5A623]'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {step.day}
                      </span>
                      <span className="text-[11px] text-[#8C5E35] font-medium truncate">
                        {step.phase}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-sm sm:text-base leading-snug text-[#1F110B] truncate">
                      {step.title}
                    </h3>

                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {step.subtitle}
                    </p>
                  </div>

                  <ChevronRight className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? 'text-[#B45309]' : 'text-gray-300'
                  }`} />
                </button>
              );
            })}
          </div>

        </div>

        {/* Bottom Banner Strip CTA */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 text-[#1F110B] border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif font-semibold text-lg sm:text-2xl text-[#1F110B]">
              Taste Sun-Cured Homemade Pickles
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
              Traditional achar varieties in glass jars with free shipping above ₹499.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto justify-center">
            <button
              onClick={() => onNavigate('all-products')}
              className="flex-1 md:flex-none px-4 py-2.5 bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Order Pickles</span>
            </button>
            <button
              onClick={() => onNavigate('combo-builder')}
              className="flex-1 md:flex-none px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-[#1F110B] border border-gray-200 font-medium text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Build Combo</span>
            </button>
          </div>
        </div>

      </div>

      {/* Fullscreen Photo Lightbox Modal for Process Photos */}
      {lightboxImage && (
        <div 
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-brand-border animate-scale-up"
          >
            <div className="p-4 bg-brand-cream border-b border-brand-border flex items-center justify-between">
              <div>
                <h4 className="font-serif font-bold text-brand-brown text-base">
                  {lightboxImage.title}
                </h4>
                <p className="text-xs text-brand-brownMuted">
                  {lightboxImage.phase} • {lightboxImage.day}
                </p>
              </div>
              <button
                onClick={() => setLightboxImage(null)}
                className="w-8 h-8 rounded-full bg-white hover:bg-gray-100 border border-brand-border flex items-center justify-center text-brand-brown cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black flex items-center justify-center max-h-[65vh]">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="max-h-[60vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="p-4 bg-white border-t border-brand-border text-xs text-brand-brown leading-relaxed">
              <p><strong>Process Description:</strong> {lightboxImage.desc}</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default MakingProcessPost;
