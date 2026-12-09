import React, { useEffect, useRef } from 'react';

export const TrustMarquee = () => {
  const scrollContainerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isPausedAfterScrollRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const items = [
    { id: 'sun-cured', text: 'Naturally Sun-Cured in Ceramic Barnis', highlight: 'Natural' },
    { id: 'mustard-oil', text: 'Cold-Pressed Mustard Oil (Kacchi Ghani)', highlight: 'Cold-Pressed' },
    { id: 'homemade', text: 'Handcrafted in Sikar, Rajasthan', highlight: 'Homemade' },
    { id: 'no-vinegar', text: 'No Synthetic Vinegar or Chemical Preservatives', highlight: 'Preservative Free' },
    { id: 'fssai', text: 'FSSAI Certified Kitchen Standards', highlight: 'Quality Assured' },
    { id: 'delivery', text: 'Free Pan-India Delivery on Orders ₹499+', highlight: 'Fast Dispatch' },
    { id: 'taste', text: 'Loved by Pickle Lovers Across India', highlight: 'Trusted Taste' },
    { id: 'packaging', text: 'Traditional Ceramic & Glass Jar Packaging', highlight: 'Zero Plastic' }
  ];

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
    const speedPxPerSec = 36;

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
      className="bg-[#2D1810] text-[#F5EEDB] text-xs sm:text-sm font-medium py-2.5 overflow-hidden relative select-none"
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
        <div className="flex items-center gap-6 sm:gap-8 w-max px-4">
          {[...items, ...items].map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-center gap-2 shrink-0 py-0.5"
            >
              <span className="text-[#F5EEDB] text-xs sm:text-sm font-medium whitespace-nowrap">
                {item.text}
              </span>
              {item.highlight && (
                <span className="text-xs font-medium text-[#D9A14A] bg-white/10 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  {item.highlight}
                </span>
              )}
              <span className="text-[#F5EEDB]/25 ml-4">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustMarquee;
