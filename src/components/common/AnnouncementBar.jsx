import React, { useEffect, useRef } from 'react';
import { 
  Truck, 
  Tag, 
  Sun, 
  Heart, 
  ShieldCheck, 
  Zap, 
  MapPin, 
  Headphones 
} from 'lucide-react';

export const AnnouncementBar = ({ onNavigate }) => {
  const scrollContainerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isPausedAfterScrollRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const announcements = [
    {
      id: 'freeship',
      icon: <Truck className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />,
      text: 'Free Express Shipping on Orders Above ₹499',
      highlight: 'FREE DELIVERY',
      action: null
    },
    {
      id: 'coupon',
      icon: <Tag className="w-3.5 h-3.5 text-emerald-400 shrink-0" />,
      text: 'Use Coupon Code DESI10 for Flat 10% OFF',
      highlight: 'CODE: DESI10',
      action: () => onNavigate && onNavigate('all-products')
    },
    {
      id: 'natural',
      icon: <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" />,
      text: 'Homemade Pickles • Sun-Cured in Ceramic Barnis',
      highlight: 'SUN-CURED',
      action: null
    },
    {
      id: 'women',
      icon: <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400/50 shrink-0" />,
      text: 'Handcrafted in Small Batches in Sikar, Rajasthan',
      highlight: 'SMALL BATCH',
      action: () => onNavigate && onNavigate('our-story')
    },
    {
      id: 'zero-chem',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />,
      text: 'No Chemical Preservatives • Cold-Pressed Mustard Oil',
      highlight: 'PURE OIL',
      action: null
    },
    {
      id: 'cod',
      icon: <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />,
      text: 'Cash on Delivery (COD) & Safe Glass Jar Delivery',
      highlight: 'COD AVAILABLE',
      action: null
    },
    {
      id: 'store',
      icon: <MapPin className="w-3.5 h-3.5 text-[#FBBF24] shrink-0" />,
      text: 'Marusthali Barni Kitchen • Piprali Road, Sikar, Rajasthan',
      highlight: 'STORE LOCATION',
      action: () => onNavigate && onNavigate('store-location')
    },
    {
      id: 'support',
      icon: <Headphones className="w-3.5 h-3.5 text-amber-300 shrink-0" />,
      text: 'Need Help with Your Order? Contact Customer Support',
      highlight: 'SUPPORT',
      action: () => onNavigate && onNavigate('our-story')
    }
  ];

  // Clear and schedule 2-second resume timer
  const scheduleResume = () => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    isPausedAfterScrollRef.current = true;
    resumeTimerRef.current = setTimeout(() => {
      isPausedAfterScrollRef.current = false;
    }, 2000);
  };

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    let floatCarry = 0;
    const speedPxPerSec = 36; // Slower, comfortable reading speed

    const step = (now) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      const el = scrollContainerRef.current;
      if (
        el &&
        !isHoveredRef.current &&
        !isTouchingRef.current &&
        !isPausedAfterScrollRef.current
      ) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          floatCarry += speedPxPerSec * dt;
          if (floatCarry >= 1) {
            const px = Math.floor(floatCarry);
            floatCarry -= px;
            el.scrollLeft += px;
            if (el.scrollLeft >= halfWidth) {
              el.scrollLeft -= halfWidth;
            }
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const handleTouchStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isTouchingRef.current = true;
    isPausedAfterScrollRef.current = true;
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
    scheduleResume();
  };

  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > 2 || Math.abs(e.deltaY) > 2) {
      scheduleResume();
    }
  };

  return (
    <div
      className="bg-[#2D1810] text-white text-xs sm:text-sm font-semibold py-2 border-b border-[#4A2D1B] overflow-hidden relative select-none"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
    >
      {/* Edge gradient smooth fades */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-14 bg-gradient-to-r from-[#2D1810] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-14 bg-gradient-to-l from-[#2D1810] to-transparent z-10 pointer-events-none" />

      {/* Scrollable Continuous Ticker (Supports finger swipe, trackpad scroll & hover pause) */}
      <div
        ref={scrollContainerRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onWheel={handleWheel}
        className="w-full overflow-x-auto no-scrollbar flex items-center touch-pan-x"
      >
        <div className="flex items-center gap-6 sm:gap-8 tracking-wide w-max px-4">
          {[...announcements, ...announcements].map((item, idx) => (
            <div 
              key={`${item.id}-${idx}`}
              onClick={item.action || undefined}
              className={`flex items-center gap-2 shrink-0 py-0.5 ${
                item.action ? 'cursor-pointer hover:text-[#FBBF24] transition-colors' : ''
              }`}
            >
              {item.icon}
              <span className="text-white text-xs sm:text-sm font-semibold whitespace-nowrap">
                {item.text}
              </span>
              {item.highlight && (
                <span className="text-xs font-bold uppercase tracking-wider text-[#FBBF24] bg-amber-950/80 border border-amber-600/50 px-2.5 py-0.5 rounded-full shadow-2xs whitespace-nowrap">
                  {item.highlight}
                </span>
              )}
              <span className="text-amber-500/40 ml-4 font-serif">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
