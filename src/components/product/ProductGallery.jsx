import React, { useState, useEffect, useRef, useMemo, lazy, Suspense } from'react';
import { ZoomIn, ChevronLeft, ChevronRight, Rotate3d } from'lucide-react';
import { get3DSettings } from'../../utils/threeSettingsStorage';

// Lazy-load the heavy 3D WebGL bundle only when requested
const MangoAchar3DViewer = lazy(() => 
  import('./MangoAchar3DViewer').then(module => ({ default: module.MangoAchar3DViewer }))
);

export const ProductGallery = ({ images = [], productName, productId }) => {
  const galleryImages = useMemo(() => {
    const list = Array.isArray(images) ? images.filter(Boolean) : [];
    const fallbacks = [
      '/images/products/mango-bowl-serving.jpg',
      '/images/products/achar-bowl-serving.jpg',
      '/images/products/marusthali-mango-jar.jpg'
    ];
    for (const fb of fallbacks) {
      if (list.length < 3 && !list.includes(fb)) {
        list.push(fb);
      }
    }
    return list;
  }, [images]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isSwiping, setIsSwiping] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  // 3D Experience Integration (Only for Mango Achar:'aam-classic')
  const [is3DActive, setIs3DActive] = useState(false);
  const [settings3D, setSettings3D] = useState(get3DSettings);

  useEffect(() => {
    const onSettingsChange = (e) => {
      if (e.detail) setSettings3D(e.detail);
    };
    window.addEventListener('marusthali:3d-settings-changed', onSettingsChange);
    return () => window.removeEventListener('marusthali:3d-settings-changed', onSettingsChange);
  }, []);

  const is3DSupported = productId ==='aam-classic'&& settings3D.isEnabled;

  // Gesture refs for 1-finger mobile touch & 2-finger laptop touchpad scroll
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchCurrentX = useRef(null);
  const didSwipeRef = useRef(false);
  const wheelDeltaAccum = useRef(0);
  const wheelLocked = useRef(false);

  // Reset active index when product changes
  useEffect(() => {
    setActiveIdx(0);
    setIsZoomed(false);
    setIs3DActive(false);
  }, [productName, productId]);

  const handleNextImg = () => {
    setActiveIdx((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImg = () => {
    setActiveIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  // Laptop 2-Finger Touchpad Horizontal Scroll Support
  const handleWheel = (e) => {
    if (galleryImages.length <= 1) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 6) {
      e.stopPropagation();
      if (wheelLocked.current) return;
      wheelDeltaAccum.current += e.deltaX;

      if (Math.abs(wheelDeltaAccum.current) > 25) {
        if (wheelDeltaAccum.current > 0) {
          handleNextImg();
        } else {
          handlePrevImg();
        }
        wheelDeltaAccum.current = 0;
        wheelLocked.current = true;
        setTimeout(() => {
          wheelLocked.current = false;
        }, 450);
      }
    }
  };

  // Mobile 1-Finger Touch Swipe Support
  const handleTouchStart = (e) => {
    if (e.targetTouches.length === 1) {
      touchStartX.current = e.targetTouches[0].clientX;
      touchStartY.current = e.targetTouches[0].clientY;
      touchCurrentX.current = e.targetTouches[0].clientX;
      didSwipeRef.current = false;
      setIsSwiping(true);
    }
  };

  const handleTouchMove = (e) => {
    if (!isSwiping || touchStartX.current === null || e.targetTouches.length !== 1) return;
    const currentX = e.targetTouches[0].clientX;
    const currentY = e.targetTouches[0].clientY;
    const diffX = currentX - touchStartX.current;
    const diffY = currentY - (touchStartY.current || 0);

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
      didSwipeRef.current = true;
      touchCurrentX.current = currentX;
      setDragOffset(Math.max(-90, Math.min(90, diffX * 0.45)));
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchCurrentX.current !== null) {
      const diffX = touchStartX.current - touchCurrentX.current;
      if (Math.abs(diffX) > 35) {
        didSwipeRef.current = true;
        if (diffX > 0) {
          handleNextImg();
        } else {
          handlePrevImg();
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
    }, 100);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const activeImage = galleryImages[activeIdx] || galleryImages[0] ||'';

  const handleMainImageTap = () => {
    if (didSwipeRef.current) return;
    setIsZoomed((prev) => !prev);
  };

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-2.5 sm:gap-4">
      
      {/* Thumbnail Strip (Flipkart-style with dedicated 3D View thumbnail for Mango Achar) */}
      <div className="flex sm:flex-col gap-2 sm:gap-3 overflow-x-auto sm:overflow-y-auto pb-1 sm:pb-0 shrink-0 no-scrollbar">
        {galleryImages.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setActiveIdx(idx);
              setIs3DActive(false);
              setIsZoomed(false);
            }}
            className={`relative w-14 h-14 sm:w-20 sm:h-20 rounded-lg sm:rounded-xl overflow-hidden border-2 transition-all p-0.5 bg-white shrink-0 cursor-pointer ${
              !is3DActive && activeIdx === idx
                ?'border-brand-green ring-2 ring-brand-green/30 shadow-xs'
                :'border-brand-border hover:border-brand-yellow/80 opacity-75 hover:opacity-100'
            }`}
          >
            <img
              src={img}
              alt={`${productName} thumbnail ${idx + 1}`}
              className="w-full h-full object-cover rounded-md sm:rounded-lg"
            />
          </button>
        ))}
      </div>

      {/* Main View Area */}
      <div 
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative flex-1 aspect-square max-h-[340px] sm:max-h-none rounded-2xl sm:rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-sm flex items-center justify-center group select-none touch-pan-y"
      >
        <img
          src={activeImage}
          alt={`${productName} - View ${activeIdx + 1}`}
          draggable={false}
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-300 scale-100"
          style={{
            transform: dragOffset ? `translateX(${dragOffset}px)` : undefined
          }}
        />
      </div>
    </div>
  );
};
