import React, { useState, useEffect, useRef, useMemo } from'react';
import { Heart, Star, ShoppingBag, Eye, Check, ChevronLeft, ChevronRight, Leaf, Flame, ArrowRight } from'lucide-react';
import { useCart } from'../../context/CartContext';
import { useWishlist } from'../../context/WishlistContext';
import { useAuth } from'../../context/AuthContext';

export const ProductCard = ({ product, onNavigate, onQuickView, activePriceRange }) => {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isLoggedIn, openAuthModal } = useAuth();

  const [selectedSize, setSelectedSize] = useState(() => {
    return product.packSizes && product.packSizes.length > 0 
      ? product.packSizes[1]?.size || product.packSizes[0].size 
      :'500 g';
  });

  // When a price range filter (e.g. ₹100-₹200, ₹200-₹300, ₹300-₹500) is active, auto-select the matching pack size
  useEffect(() => {
    if (!product.packSizes || product.packSizes.length === 0) return;
    if (activePriceRange && (activePriceRange.min > 0 || activePriceRange.max < 1500)) {
      const currentSizeObj = product.packSizes.find(s => s.size === selectedSize);
      const currentInRange = currentSizeObj && currentSizeObj.price >= activePriceRange.min && currentSizeObj.price <= activePriceRange.max;
      if (!currentInRange) {
        const matchingPack = product.packSizes.find(
          s => s.price >= activePriceRange.min && s.price <= activePriceRange.max
        );
        if (matchingPack) {
          setSelectedSize(matchingPack.size);
        }
      }
    }
  }, [activePriceRange?.min, activePriceRange?.max, product.packSizes]);

  // Default to Medium spice level initially as requested
  const [selectedSpice, setSelectedSpice] = useState('Medium');

  const [addedAnim, setAddedAnim] = useState(false);

  // Build product image gallery list for this product (No auto-change, only product's own images)
  const galleryImages = useMemo(() => {
    const imgs = [];
    if (product.image) imgs.push(product.image);
    if (Array.isArray(product.gallery)) {
      product.gallery.forEach(img => {
        if (img && !imgs.includes(img)) imgs.push(img);
      });
    }
    const fallbacks = [
      '/images/products/mango-bowl-serving.jpg',
      '/images/products/achar-bowl-serving.jpg',
      '/images/products/marusthali-mango-jar.jpg'
    ];
    for (const fb of fallbacks) {
      if (imgs.length < 3 && !imgs.includes(fb)) {
        imgs.push(fb);
      }
    }
    return imgs;
  }, [product.image, product.gallery]);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const currentImg = galleryImages[activeImgIdx] || galleryImages[0] ||'';

  // Gesture refs for 1-finger mobile touch & 2-finger laptop touchpad scroll
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const touchCurrentX = useRef(null);
  const didSwipeRef = useRef(false);
  const wheelDeltaAccum = useRef(0);
  const wheelLocked = useRef(false);

  const handleNextImg = (e) => {
    if (e) e.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrevImg = (e) => {
    if (e) e.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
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
      setDragOffset(Math.max(-60, Math.min(60, diffX * 0.4)));
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchCurrentX.current !== null) {
      const diffX = touchStartX.current - touchCurrentX.current;
      if (Math.abs(diffX) > 30) {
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

  // Price calculations based on selected size
  const currentVariant = product.packSizes?.find(s => s.size === selectedSize) || {
    price: product.price,
    mrp: product.mrp
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const spiceText = selectedSpice ==='Low'?'Mild': selectedSpice;
    addToCart(product, selectedSize, 1, `Spice: ${spiceText}`);
    setAddedAnim(true);
    setTimeout(() => setAddedAnim(false), 1200);
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    const spiceText = selectedSpice ==='Low'?'Mild': selectedSpice;
    addToCart(product, selectedSize, 1, `Spice: ${spiceText}`);
    if (!isLoggedIn) {
      openAuthModal(() => {
        onNavigate('checkout');
      });
    } else {
      onNavigate('checkout');
    }
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  // Tapping on the Image opens this Product's Detail page
  const handleImageTap = (e) => {
    e.stopPropagation();
    if (didSwipeRef.current) return;
    onNavigate('product-detail', { productId: product.id });
  };

  const handleCardClick = () => {
    if (didSwipeRef.current) return;
    onNavigate('product-detail', { productId: product.id });
  };

  const isFavorited = isInWishlist(product.id);

  const getBadgeStyle = () => {
    if (product.badge ==='Bestseller'|| product.badgeType ==='bestseller') {
      return'bg-[#2D1810]/90 text-[#F5A623] border-[#4A2B1E]';
    }
    if (product.badge ==='Spicy'|| product.badgeType ==='spicy') {
      return'bg-[#8B1E1E]/90 text-white border-[#731818]';
    }
    if (product.badge ==='New'|| product.badgeType ==='new') {
      return'bg-[#1E5631]/90 text-white border-[#174326]';
    }
    return'bg-[#2D1810]/90 text-[#FAF4E6] border-[#4A2B1E]';
  };

  const spiceDetails = {
    Low: { label:'Mild', level: 1 },
    Medium: { label:'Medium', level: 2 },
    Spicy: { label:'Spicy', level: 3 }
  };

  const handleSpiceCycle = (e) => {
    e.stopPropagation();
    const cycle = ['Medium','Spicy','Low'];
    const next = cycle[(cycle.indexOf(selectedSpice) + 1) % cycle.length];
    setSelectedSpice(next);
  };

  const currentSpice = spiceDetails[selectedSpice] || spiceDetails.Medium;

  return (
    <div 
      onClick={handleCardClick}
      className="group bg-[#FFFDF9] rounded-2xl border border-[#E2D6C3] hover:border-[#B45309] transition-colors duration-200 flex flex-col cursor-pointer relative overflow-hidden"
    >
      {/* Product Image Stage with Signature Wave Divider */}
      <div 
        onClick={handleImageTap}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-square w-full bg-[#EFE6D8] overflow-hidden flex items-center justify-center p-2.5 sm:p-3 select-none touch-pan-y"
      >
        {/* Inner Picture Frame */}
        <div 
          className="w-full h-full relative rounded-xl overflow-hidden border border-[#D8CBB8]"
          style={{
            transform: dragOffset ? `translateX(${dragOffset}px)` : undefined,
            transition: isSwiping ?'none':'transform 0.3s ease-out'
          }}
        >
          <img 
            src={currentImg} 
            alt={`${product.name} - View ${activeImgIdx + 1}`} 
            className="w-full h-full object-cover" 
            loading="lazy"
            decoding="async"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Left / Right Subtle Chevrons on Hover (Desktop) */}
        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImg}
              aria-label="Previous image"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/95 hover:bg-white text-[#2D1810] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-[#D8CBB8]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleNextImg}
              aria-label="Next image"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/95 hover:bg-white text-[#2D1810] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 border border-[#D8CBB8]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-4 right-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors z-10 backdrop-blur-xs ${
            isFavorited 
              ?'bg-rose-50 text-rose-600 border border-rose-300'
              :'bg-white/95 text-[#2D1810] hover:text-rose-600 hover:bg-white border border-[#D8CBB8]'
          }`}
          title={isFavorited ?'Remove from Wishlist':'Add to Wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFavorited ?'fill-current text-rose-600':''}`} />
        </button>

        {/* Quick View Button on Hover */}
        {onQuickView && (
          <button
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="hidden sm:flex absolute bottom-11 left-1/2 -translate-x-1/2 bg-white/95 hover:bg-white text-[#2D1810] text-xs font-medium py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 items-center gap-1.5 border border-[#D8CBB8] z-10 whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5 text-[#1E5631]" /> Quick View
          </button>
        )}

        {/* Signature Layered Wave Line Transition */}
        <div className="absolute -bottom-0.5 inset-x-0 overflow-hidden leading-none z-10 pointer-events-none">
          <svg className="w-full h-3 sm:h-3.5 text-[#FFFDF9] fill-current block" viewBox="0 0 300 20" preserveAspectRatio="none">
            <path d="M0,6 C75,18 150,2 225,12 C265,17 285,5 300,8 L300,20 L0,20 Z" fill="#E2D6C3" opacity="0.45" />
            <path d="M0,9 C70,1 145,17 215,8 C260,3 285,14 300,9 L300,20 L0,20 Z" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Origin Tag & Star Rating */}
          <div className="flex items-center justify-between gap-1 text-xs mb-1">
            <span className="font-medium text-[#8C5E35] truncate">
              {product.categoryName ||'Sikar • Sun-Cured'}
            </span>
            <div className="flex items-center gap-1 text-[#2D1810] font-medium text-xs shrink-0 tabular-nums">
              <Star className="w-3.5 h-3.5 text-[#D97706] fill-current" />
              <span>{product.rating}</span>
              <span className="text-[#8C7A6B]">
                ({product.reviewCount > 999 ? `${(product.reviewCount/1000).toFixed(1)}k` : product.reviewCount})
              </span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-serif font-semibold text-base sm:text-lg text-[#1F110B] group-hover:text-[#9A4707] transition-colors line-clamp-1 leading-snug">
            {product.name}
          </h3>
        </div>

        {/* Pack Size Segmented Dial */}
        {product.packSizes && product.packSizes.length > 1 && (
          <div className="bg-[#FAF4E6] p-1 rounded-xl border border-[#E2D6C3] flex items-center gap-1">
            {product.packSizes.map(p => {
              const isSel = selectedSize === p.size;
              return (
                <button
                  key={p.size}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setSelectedSize(p.size); }}
                  className={`flex-1 py-1 rounded-lg text-[11px] sm:text-xs font-medium transition-colors cursor-pointer text-center tabular-nums ${
                    isSel
                      ?'bg-[#2D1810] text-white'
                      :'text-[#5A493F] hover:text-[#1F110B]'
                  }`}
                >
                  {p.size}
                </button>
              );
            })}
          </div>
        )}

        {/* Interactive Single-Tap Spice Indicator Strip */}
        <div 
          onClick={handleSpiceCycle}
          className="flex items-center justify-between gap-1 px-2 sm:px-3 py-1.5 rounded-xl border border-[#E2D6C3] bg-[#FAF4E6]/60 hover:bg-[#FAF4E6] cursor-pointer transition-colors select-none overflow-hidden"
          title="Click to change spice level"
        >
          <div className="flex items-center gap-1 min-w-0 flex-nowrap">
            <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#9A4707] shrink-0" />
            <span className="text-[11px] sm:text-xs font-medium text-[#5A493F] whitespace-nowrap hidden sm:inline">Spice:</span>
            <span className="text-[11px] sm:text-xs font-semibold text-[#1F110B] whitespace-nowrap truncate">
              {currentSpice.label}
            </span>
            <span className="inline-flex items-center gap-0.5 ml-0.5 shrink-0" aria-hidden="true">
              {[1, 2, 3].map((dot) => (
                <span
                  key={dot}
                  className={`w-1.5 h-1.5 rounded-full ${
                    dot <= currentSpice.level ?'bg-[#B45309]':'bg-[#D8CBB8]'
                  }`}
                />
              ))}
            </span>
          </div>
          <span className="text-[10px] sm:text-[11px] font-medium text-[#8C5E35] hover:text-[#1F110B] transition-colors shrink-0 whitespace-nowrap">
            Change
          </span>
        </div>

        {/* Price & Add to Cart Section */}
        <div className="pt-1 relative">
          <div className="flex items-baseline justify-between mb-2.5">
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-lg sm:text-xl font-semibold text-[#1F110B]">
                ₹{currentVariant.price}
              </span>
              {currentVariant.mrp && currentVariant.mrp > currentVariant.price && (
                <span className="text-xs text-[#8C7A6B] line-through font-medium">
                  ₹{currentVariant.mrp}
                </span>
              )}
            </div>
            {currentVariant.mrp && currentVariant.mrp > currentVariant.price && (
              <span className="text-[11px] font-medium text-[#1E5631] bg-[#EDF5EF] border border-[#C6DFCD] px-2 py-0.5 rounded-md tabular-nums">
                {product.discount ||'17% OFF'}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              onClick={handleAddToCart}
              className={`py-2 px-2 rounded-xl font-semibold text-[11px] sm:text-xs flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                addedAnim
                  ?'bg-[#174326] text-white'
                  :'bg-[#1E5631] hover:bg-[#174326] text-white'
              }`}
            >
              {addedAnim ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white shrink-0" />
                  <span className="truncate">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
                  <span className="truncate">Add</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              className="py-2 px-2 rounded-xl font-bold text-[11px] sm:text-xs bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <span className="truncate">Buy Now</span>
              <ArrowRight className="w-3 h-3 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


