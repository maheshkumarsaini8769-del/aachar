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
  const leftRotate = -30 + scrollProgress * 40;      // -30deg -> +10deg
  const leftY = (0.5 - scrollProgress) * 36;

  const centerRotate = 22 - scrollProgress * 32;     // +22deg -> -10deg
  const centerY = (0.5 - scrollProgress) * 28;

  const rightRotate = 28 - scrollProgress * 50;      // +28deg -> -22deg
  const rightY = (0.5 - scrollProgress) * 40;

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
      className="relative w-full overflow-hidden select-none cursor-pointer bg-transparent border-y border-brand-yellow/30 h-[340px] sm:h-[440px] md:h-[540px] lg:h-[600px] flex items-center justify-center group"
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
              className="text-[#1F110B] font-bold uppercase tracking-[-0.04em] leading-none px-8 sm:px-14 md:px-20 text-[84px] sm:text-[132px] md:text-[180px] lg:text-[220px]"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              NEW PRODUCTS
            </span>
          ))}
        </div>
      </div>

      {/* JAR 1: Left Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[10%] sm:top-[8%] left-[6%] sm:left-[12%] md:left-[15%] w-[82px] sm:w-[125px] md:w-[155px] lg:w-[185px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${leftY}px, 0) rotate(${leftRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Rajasthani Mango Achar Jar"
          className="w-full h-auto drop-shadow-[0_18px_24px_rgba(45,24,16,0.26)] group-hover:scale-105 transition-transform duration-500"
          loading="eager"
          draggable="false"
        />
      </div>

      {/* JAR 2: Bottom-Center Floating Parallax Jar */}
      <div
        className="absolute z-20 bottom-[4%] sm:bottom-[3%] md:bottom-[3%] left-[38%] sm:left-[41%] md:left-[42%] w-[96px] sm:w-[140px] md:w-[175px] lg:w-[210px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${centerY}px, 0) rotate(${centerRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Rajasthani Mango Achar 500g"
          className="w-full h-auto drop-shadow-[0_20px_28px_rgba(45,24,16,0.30)] group-hover:scale-105 transition-transform duration-500"
          loading="eager"
          draggable="false"
        />
      </div>

      {/* JAR 3: Right Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[16%] sm:top-[17%] right-[6%] sm:right-[12%] md:right-[16%] w-[66px] sm:w-[95px] md:w-[120px] lg:w-[145px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${rightY}px, 0) rotate(${rightRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Achar Sun Dried Mango Pickle"
          className="w-full h-auto drop-shadow-[0_16px_22px_rgba(45,24,16,0.24)] group-hover:scale-105 transition-transform duration-500"
          loading="eager"
          draggable="false"
        />
      </div>
    </section>
  );
};
