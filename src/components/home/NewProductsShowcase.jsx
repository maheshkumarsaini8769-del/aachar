import React, { useEffect, useRef, useState } from 'react';

export const NewProductsShowcase = ({ onNavigate }) => {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0.5);

  useEffect(() => {
    let rafId = null;

    const updateParallax = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowH = window.innerHeight || 800;
      // 0 when section enters bottom of viewport, 1 when section exits top
      const total = windowH + rect.height;
      const current = windowH - rect.top;
      const progress = Math.max(0, Math.min(1, current / total));
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Smooth scroll-linked transforms matching the 3-can parallax keyframes
  const leftRotate = -34 + scrollProgress * 44;      // -34deg -> +10deg
  const leftY = (0.5 - scrollProgress) * 32;

  const centerRotate = 26 - scrollProgress * 36;     // +26deg -> -10deg
  const centerY = (0.5 - scrollProgress) * 26;

  const rightRotate = 30 - scrollProgress * 56;      // +30deg -> -26deg
  const rightY = (0.5 - scrollProgress) * 36;

  const handleOpenProduct = () => {
    if (onNavigate) {
      onNavigate('product-detail', { productId: 'aam-classic' });
    }
  };

  return (
    <section
      ref={sectionRef}
      onClick={handleOpenProduct}
      aria-label="New Products Showcase"
      className="relative w-full overflow-hidden select-none cursor-pointer bg-[#FF702D] h-[340px] sm:h-[460px] md:h-[580px] lg:h-[680px] flex items-center justify-center group"
    >
      {/* Infinite Horizontal Oswald Marquee: NEW PRODUCTS */}
      <div className="w-full overflow-hidden flex items-center pointer-events-none z-0">
        <div
          className="animate-marquee flex items-center whitespace-nowrap will-change-transform"
          style={{ animationDuration: '20s' }}
        >
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              className="text-black font-bold uppercase tracking-[-0.04em] leading-none px-8 sm:px-14 md:px-20 text-[92px] sm:text-[140px] md:text-[190px] lg:text-[240px]"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              NEW PRODUCTS
            </span>
          ))}
        </div>
      </div>

      {/* JAR 1: Left Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[6%] sm:top-[4%] left-[4%] sm:left-[10%] md:left-[13%] w-[112px] sm:w-[175px] md:w-[230px] lg:w-[280px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${leftY}px, 0) rotate(${leftRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.png"
          alt="Marusthali Rajasthani Mango Achar Jar"
          className="w-full h-auto drop-shadow-[0_20px_28px_rgba(0,0,0,0.32)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>

      {/* JAR 2: Bottom-Center Floating Parallax Jar (peeking from bottom edge) */}
      <div
        className="absolute z-20 -bottom-[10%] sm:-bottom-[12%] md:-bottom-[14%] left-[38%] sm:left-[40%] md:left-[41%] w-[128px] sm:w-[200px] md:w-[260px] lg:w-[310px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${centerY}px, 0) rotate(${centerRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.png"
          alt="Marusthali Rajasthani Mango Achar 500g"
          className="w-full h-auto drop-shadow-[0_24px_34px_rgba(0,0,0,0.38)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>

      {/* JAR 3: Right Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[14%] sm:top-[16%] right-[4%] sm:right-[10%] md:right-[15%] w-[84px] sm:w-[130px] md:w-[165px] lg:w-[195px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${rightY}px, 0) rotate(${rightRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.png"
          alt="Marusthali Achar Sun Dried Mango Pickle"
          className="w-full h-auto drop-shadow-[0_18px_24px_rgba(0,0,0,0.28)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>
    </section>
  );
};
