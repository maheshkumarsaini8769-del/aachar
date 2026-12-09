import React, { useEffect, useRef } from 'react';

export const AnnouncementBar = ({ onNavigate }) => {
  const scrollContainerRef = useRef(null);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isPausedAfterScrollRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const announcements = [
    {
      id: 'freeship',
      text: 'Free Express Shipping on Orders Above ₹499',
      highlight: 'Free Delivery',
      action: null
    },
    {
      id: 'coupon',
      text: 'Use Coupon Code DESI10 for Flat 10% OFF',
      highlight: 'Code: DESI10',
      action: () => onNavigate && onNavigate('all-products')
    },
    {
      id: 'natural',
      text: 'Homemade Pickles • Sun-Cured in Ceramic Barnis',
      highlight: 'Sun-Cured',
      action: null
    },
    {
      id: 'support',
      text: 'Need Help with Your Order? Contact Customer Support',
      highlight: 'Support',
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
      className="bg-[#18181B] text-white text-xs sm:text-sm font-medium py-2 overflow-hidden relative select-none"
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
    >
      {/* Edge gradient smooth fades */}
      <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-14 bg-gradient-to-r from-[#18181B] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-14 bg-gradient-to-l from-[#18181B] to-transparent z-10 pointer-events-none" />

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
          {[...announcements, ...announcements].map((item, idx) => (
            <div 
              key={`${item.id}-${idx}`}
              onClick={item.action || undefined}
              className={`flex items-center gap-2 shrink-0 py-0.5 ${
                item.action ? 'cursor-pointer hover:text-[#F5A623] transition-colors' : ''
              }`}
            >
              <span className="text-white text-xs sm:text-sm font-medium whitespace-nowrap">
                {item.text}
              </span>
              {item.highlight && (
                <span className="text-xs font-medium text-[#F5A623] bg-white/10 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                  {item.highlight}
                </span>
              )}
              <span className="text-white/25 ml-4">•</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;
