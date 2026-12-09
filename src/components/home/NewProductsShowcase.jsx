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
      className="relative w-full overflow-hidden select-none cursor-pointer bg-transparent border-y border-brand-yellow/30 h-[440px] sm:h-[580px] md:h-[720px] lg:h-[820px] flex items-center justify-center group"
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
              className="text-[#1F110B] font-bold uppercase tracking-[-0.04em] leading-none px-8 sm:px-14 md:px-20 text-[88px] sm:text-[138px] md:text-[190px] lg:text-[240px]"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              NEW PRODUCTS
            </span>
          ))}
        </div>
      </div>

      {/* JAR 1: Left Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[7%] sm:top-[6%] left-[4%] sm:left-[10%] md:left-[13%] w-[118px] sm:w-[185px] md:w-[240px] lg:w-[290px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${leftY}px, 0) rotate(${leftRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Rajasthani Mango Achar Jar"
          className="w-full h-auto drop-shadow-[0_20px_28px_rgba(45,24,16,0.28)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>

      {/* JAR 2: Bottom-Center Floating Parallax Jar */}
      <div
        className="absolute z-20 bottom-[3%] sm:bottom-[2%] md:bottom-[2%] left-[36%] sm:left-[39%] md:left-[40%] w-[132px] sm:w-[205px] md:w-[265px] lg:w-[320px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${centerY}px, 0) rotate(${centerRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Rajasthani Mango Achar 500g"
          className="w-full h-auto drop-shadow-[0_24px_34px_rgba(45,24,16,0.34)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>

      {/* JAR 3: Right Floating Parallax Jar */}
      <div
        className="absolute z-10 top-[14%] sm:top-[15%] right-[4%] sm:right-[10%] md:right-[14%] w-[92px] sm:w-[145px] md:w-[180px] lg:w-[215px] pointer-events-none will-change-transform"
        style={{
          transform: `translate3d(0, ${rightY}px, 0) rotate(${rightRotate}deg)`,
          transition: 'transform 0.08s linear'
        }}
      >
        <img
          src="/images/products/marusthali-mango-jar-cutout.webp"
          alt="Marusthali Achar Sun Dried Mango Pickle"
          className="w-full h-auto drop-shadow-[0_18px_24px_rgba(45,24,16,0.25)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          draggable="false"
        />
      </div>
    </section>
  );
};
