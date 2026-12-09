import React, { useState, useRef, useEffect } from'react';
import { 
  ArrowRight,
  Leaf,
  Package,
  Pause, 
  Play, 
  ShieldCheck,
  Users,
  Volume2, 
  VolumeX
} from'lucide-react';

export const HeroSection = ({ onNavigate }) => {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !=='undefined'? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    if (typeof window ==='undefined'|| !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mq.matches);
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const videoRef = useRef(null);
  const heroDesktopVidRef = useRef(null);
  const heroMobileVidRef = useRef(null);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchCurrentX = useRef(null);
  const mouseStartX = useRef(null);
  const isMouseDragging = useRef(false);
  const didSwipeRef = useRef(false);
  const touchDidMoveRef = useRef(false);
  const wheelLocked = useRef(false);
  const wheelDeltaAccum = useRef(0);

  // 4 Curated Slides: 3 Product Slides (tap -> all-products) + 1 Combo Pack Slide (tap -> combo-builder)
  const slides = [
    {
      id:'slide-0',
      tag:'Marusthali Achar • Sikar, Rajasthan',
      title1:'Authentic Homemade Taste,',
      title2:'Delivered to Every Doorstep',
      desc:'Traditional Rajasthani homemade pickles, prepared with stone-ground spices, pure mustard oil, and authentic family warmth.',
      primaryBtn:'Shop Pickles',
      primaryTarget:'all-products',
      secondaryBtn:'Explore Combos',
      secondaryTarget:'combo-builder',
      imageTapTarget:'all-products',
      imageTapLabel:'View All Products',
      bgImage:'/images/hero/hero-1.jpg',
      badge1:'100% Homemade',
      badge2:'No Preservatives',
      badge3:'Made by Rural Women'
    },
    {
      id:'slide-1',
      tag:'100% Homemade & Pure',
      title1:'Cherished Family Recipes,',
      title2:'Straight from Ceramic Barnis',
      desc:'Pure cold-pressed mustard oil, sun-ripened green mangoes, and cherished traditional recipes.',
      primaryBtn:'Explore All Pickles',
      primaryTarget:'all-products',
      secondaryBtn:'Explore Combos',
      secondaryTarget:'combo-builder',
      imageTapTarget:'all-products',
      imageTapLabel:'View All Products',
      bgImage:'/images/hero/hero-2.jpg',
      badge1:'Sun-Cured Ceramic Jar',
      badge2:'Zero Chemicals',
      badge3:'Village Heritage'
    },
    {
      id:'slide-2',
      tag:'Stone-Ground Spices & Solar Cured',
      title1:'Stone-Ground Spices,',
      title2:'Pure Mustard Oil',
      desc:'Zero chemical preservatives, 21-day solar-cured pickles in authentic Banarasi and Ramkela recipes.',
      primaryBtn:'Shop All Pickles',
      primaryTarget:'all-products',
      secondaryBtn:'Explore Combos',
      secondaryTarget:'combo-builder',
      imageTapTarget:'all-products',
      imageTapLabel:'View All Products',
      bgImage:'/images/hero/hero-3.jpg',
      badge1:'Stone-Ground Spices',
      badge2:'Cold-Pressed Mustard Oil',
      badge3:'21-Day Solar Aged'
    },
    {
      id:'slide-3',
      tag:'Custom Combo Pack',
      title1:'Build Your Own Achar Combo,',
      title2:'Pick 2, 3 or 4 Jars & Save 23%',
      desc:'Choose your favorite Marusthali Achar glass jar boxes in a custom Combo Pack with free wooden spoon & shockproof packing.',
      primaryBtn:'Build Your Combo Pack',
      primaryTarget:'combo-builder',
      secondaryBtn:'View All Products',
      secondaryTarget:'all-products',
      imageTapTarget:'combo-builder',
      imageTapLabel:'Open Combo Builder',
      isComboSlide: true,
      bgImage:'/images/hero/hero-4.jpg',
      badge1:'Custom 2/3/4 Jar Box',
      badge2:'Save Up to 23%',
      badge3:'Free Wooden Spoon'
    }
  ];

  const currentSlide = slides[activeSlide];

  // Stop video immediately if it is playing
  const stopVideoIfPlaying = () => {
    if (isPlayingVideo) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      setIsPlayingVideo(false);
    }
  };

  const handleNextSlide = () => {
    stopVideoIfPlaying();
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrevSlide = () => {
    stopVideoIfPlaying();
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSelectDot = (idx) => {
    stopVideoIfPlaying();
    setActiveSlide(idx);
  };

  // Keep slide-0 video visible on initial load; auto-advance only if user navigated to another slide
  useEffect(() => {
    if (isPlayingVideo || isSwiping || activeSlide === 0) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPlayingVideo, isSwiping, slides.length, activeSlide]);

  // Ensure hero video autoplays reliably across browsers
  useEffect(() => {
    [heroDesktopVidRef.current, heroMobileVidRef.current].forEach((el) => {
      if (!el) return;
      el.defaultMuted = true;
      el.muted = isMuted;
      el.play().catch(() => {});
    });
  }, [isMuted, activeSlide]);

  // Laptop Touchpad & Horizontal Gesture Support
  const handleWheel = (e) => {
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = isHorizontal ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (Math.abs(delta) > 4) {
      if (wheelLocked.current) return;
      wheelDeltaAccum.current += delta;

      if (Math.abs(wheelDeltaAccum.current) > 20) {
        if (wheelDeltaAccum.current > 0) {
          handleNextSlide();
        } else {
          handlePrevSlide();
        }
        wheelDeltaAccum.current = 0;
        wheelLocked.current = true;
        setTimeout(() => {
          wheelLocked.current = false;
        }, 500);
      }
    }
  };

  // Mobile 1-Finger Touch Swipe Support (with live finger-following physics)
  const handleTouchStart = (e) => {
    if (e.targetTouches.length === 1) {
      touchStartX.current = e.targetTouches[0].clientX;
      touchStartY.current = e.targetTouches[0].clientY;
      touchCurrentX.current = e.targetTouches[0].clientX;
      didSwipeRef.current = false;
      touchDidMoveRef.current = false;
      setIsSwiping(true);
    }
  };

  const handleTouchMove = (e) => {
    if (!isSwiping || touchStartX.current === null || e.targetTouches.length !== 1) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const diffX = currentX - touchStartX.current;
    const diffY = currentY - (touchStartY.current || 0);

    // If finger moved more than 6px in ANY direction (scroll or swipe), mark moved so click won't fire
    if (Math.abs(diffX) > 6 || Math.abs(diffY) > 6) {
      touchDidMoveRef.current = true;
    }

    // Only track horizontal 1-finger swipe for carousel drag
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
      didSwipeRef.current = true;
      touchCurrentX.current = currentX;
      setDragOffset(Math.max(-120, Math.min(120, diffX * 0.45)));
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchCurrentX.current !== null) {
      const diffX = touchStartX.current - touchCurrentX.current;
      if (Math.abs(diffX) > 35) {
        didSwipeRef.current = true;
        touchDidMoveRef.current = true;
        if (diffX > 0) {
          handleNextSlide();
        } else {
          handlePrevSlide();
        }
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    touchCurrentX.current = null;
    setDragOffset(0);
    setIsSwiping(false);
    setTimeout(() => {
      didSwipeRef.current = false;
      touchDidMoveRef.current = false;
    }, 250);
  };

  // Desktop Mouse Drag Support
  const handleMouseDown = (e) => {
    if (e.button === 0) {
      mouseStartX.current = e.clientX;
      isMouseDragging.current = true;
      didSwipeRef.current = false;
      touchDidMoveRef.current = false;
      setIsSwiping(true);
    }
  };

  const handleMouseMove = (e) => {
    if (!isMouseDragging.current || mouseStartX.current === null) return;
    const diffX = e.clientX - mouseStartX.current;
    if (Math.abs(diffX) > 6) {
      touchDidMoveRef.current = true;
    }
    if (Math.abs(diffX) > 10) {
      didSwipeRef.current = true;
    }
    setDragOffset(Math.max(-120, Math.min(120, diffX * 0.35)));
  };

  const handleMouseUp = (e) => {
    if (!isMouseDragging.current || mouseStartX.current === null) return;
    const diff = mouseStartX.current - e.clientX;
    if (Math.abs(diff) > 40) {
      didSwipeRef.current = true;
      touchDidMoveRef.current = true;
      if (diff > 0) {
        handleNextSlide();
      } else {
        handlePrevSlide();
      }
    }
    mouseStartX.current = null;
    isMouseDragging.current = false;
    setDragOffset(0);
    setIsSwiping(false);
    setTimeout(() => {
      didSwipeRef.current = false;
      touchDidMoveRef.current = false;
    }, 250);
  };

  // Tap on Hero Image -> Opens Products Page ONLY if user actually tapped without scrolling
  const handleImageTap = (slide) => {
    if (didSwipeRef.current || touchDidMoveRef.current) return;
    const targetSlide = slide || currentSlide;
    if (targetSlide.isComboSlide || targetSlide.imageTapTarget ==='combo-builder') {
      onNavigate('combo-builder');
    } else {
      onNavigate(targetSlide.imageTapTarget ||'all-products');
    }
  };

  // Video play / pause handler
  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlayingVideo) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(e => console.log('Playback error', e));
      }
      setIsPlayingVideo(!isPlayingVideo);
    } else {
      setIsPlayingVideo(!isPlayingVideo);
    }
  };

  useEffect(() => {
    if (videoRef.current) {
      if (isPlayingVideo) {
        videoRef.current.play().catch(e => {
          console.log('Autoplay muted deferred', e);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlayingVideo]);

  return (
    <section 
      className="relative w-full bg-white overflow-hidden border-b border-gray-100"
    >
      
      {/* ================= DESKTOP LAYOUT (Full-Width Hero, Swipe/Trackpad Slide) ================= */}
      <div className="hidden md:block">
        <div 
          onClick={() => handleImageTap(currentSlide)}
          className="relative w-full min-h-[760px] lg:min-h-[860px] overflow-hidden select-none cursor-pointer touch-pan-y group"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          
          {/* Dynamic Background Slider Track with Smooth Horizontal Slide */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <div 
              className={`flex w-full h-full ${isSwiping ?'transition-none':'transition-transform duration-600 ease-out'}`}
              style={{ transform: `translateX(calc(-${activeSlide * 100}% + ${dragOffset}px))` }}
            >
              {slides.map((s) => (
                <div key={s.id} className="w-full h-full shrink-0 relative overflow-hidden">
                  <img
                    src={s.bgImage}
                    alt={s.title1}
                    className="w-full h-full object-cover object-center select-none"
                    draggable="false"
                  />
                  {/* Subtle left-side scrim for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent pointer-events-none" />
                </div>
              ))}
            </div>
          </div>

          {/* Foreground Content Container */}
          <div className="w-full max-w-[1360px] mx-auto min-h-[760px] lg:min-h-[860px] relative z-10 flex items-center px-8 lg:px-14 pt-32 pb-20 pointer-events-none">
            
            {/* Transparent Card with Subtle Border & Shadow */}
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-transparent border border-white/25 rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.45)] max-w-lg lg:max-w-[540px] cursor-default pointer-events-auto"
            >
              {/* 3D Fluffy / Plush Headline */}
              <h1 className="font-sans text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-white leading-[1.14] tracking-tight mb-3 [text-shadow:0_2px_0_rgba(255,255,255,0.28),0_4px_0_rgba(120,53,15,0.25),0_10px_24px_rgba(0,0,0,0.35)]">
                {currentSlide.title1} <br />
                <span className="bg-gradient-to-r from-[#FFE8B3] via-[#FFD6E0] to-[#FFF0C2] bg-clip-text text-transparent drop-shadow-[0_3px_10px_rgba(0,0,0,0.28)]">
                  {currentSlide.title2}
                </span>
              </h1>

              {/* Description */}
              <p className="text-sm text-white/95 font-medium leading-relaxed max-w-md drop-shadow-xs">
                {currentSlide.desc}
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ================= MOBILE LAYOUT (< md) Full-Screen Image with Overlaid Text ================= */}
      <div className="md:hidden relative w-full">
        <div 
          onClick={() => handleImageTap(currentSlide)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
          className="relative w-full h-[78svh] min-h-[500px] bg-stone-900 overflow-hidden cursor-pointer touch-pan-y select-none"
        >
          
          {/* Real Horizontal Sliding Track on Mobile */}
          <div 
            className={`flex w-full h-full ${isSwiping ?'transition-none':'transition-transform duration-500 ease-out'}`}
            style={{ transform: `translateX(calc(-${activeSlide * 100}% + ${dragOffset}px))` }}
          >
            {slides.map((s) => (
              <div key={s.id} className="w-full h-full shrink-0 relative overflow-hidden">
                <img
                  src={s.bgImage}
                  alt={s.title1}
                  className="w-full h-full object-cover object-center select-none"
                  draggable="false"
                />
                {/* Gradient scrim for text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15 pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Overlaid Shadow-Only Text Card Inside Mobile Hero */}
          <div className="absolute inset-0 z-10 flex items-center px-4 pt-8 pb-8 pointer-events-none">
            <div 
              onClick={(e) => e.stopPropagation()}
              className="bg-transparent border border-white/25 rounded-3xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] cursor-default pointer-events-auto"
            >
              {/* 3D Fluffy / Plush Headline */}
              <h1 className="font-sans text-2xl font-extrabold text-white leading-[1.15] tracking-tight mb-2 [text-shadow:0_2px_0_rgba(255,255,255,0.28),0_4px_0_rgba(120,53,15,0.25),0_8px_20px_rgba(0,0,0,0.35)]">
                {currentSlide.title1} <br />
                <span className="bg-gradient-to-r from-[#FFE8B3] via-[#FFD6E0] to-[#FFF0C2] bg-clip-text text-transparent drop-shadow-[0_3px_10px_rgba(0,0,0,0.28)]">
                  {currentSlide.title2}
                </span>
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm text-white/95 font-medium leading-relaxed drop-shadow-xs">
                {currentSlide.desc}
              </p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
