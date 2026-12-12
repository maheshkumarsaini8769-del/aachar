import React, { useState, useRef, useEffect } from'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  User, 
  Menu, 
  X, 
  ArrowRight,
  LayoutGrid,
  MoreHorizontal,
  Settings,
  MapPin
} from'lucide-react';
import { useCart } from'../../context/CartContext';
import { useWishlist } from'../../context/WishlistContext';
import { useAuth } from'../../context/AuthContext';
import { useLocation } from'../../context/LocationContext';
import { products } from'../../data/products';
import { BrandLogo } from './BrandLogo';
import { useBackHandler } from '../../hooks/useBackHandler';

export const Header = ({ currentView, onNavigate }) => {
  const { totalItemsCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const { isLoggedIn, openAuthModal } = useAuth();
  const { currentLocation, openLocationModal } = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchRef = useRef(null);

  useBackHandler(isMobileMenuOpen, () => setIsMobileMenuOpen(false), 'mobile-menu');

  // Category roundels smooth swipe, finger scroll, trackpad & mouse drag support
  const roundelsRef = useRef(null);
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);
  const isDraggingRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const scrollTimerRef = useRef(null);

  // Wheel horizontal scrolling support for laptop trackpad and mouse wheel
  useEffect(() => {
    const el = roundelsRef.current;
    if (!el) return;
    const handleWheel = (e) => {
      // If user is already scrolling horizontally via trackpad deltaX, let native scroll handle it
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        return;
      }
      // If user scrolls mouse wheel or 2-finger vertical scroll over roundels, translate to horizontal scroll
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  // When scrolling (native touch, trackpad, or momentum), guard against accidental click
  const handleScroll = () => {
    isDraggingRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      isDraggingRef.current = false;
    }, 150);
  };

  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    isMouseDownRef.current = true;
    isDraggingRef.current = false;
    setIsDragging(false);
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    startXRef.current = clientX;
    scrollLeftStartRef.current = roundelsRef.current ? roundelsRef.current.scrollLeft : 0;
  };

  const handlePointerMove = (e) => {
    if (!isMouseDownRef.current || !roundelsRef.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX);
    const diff = clientX - startXRef.current;
    if (Math.abs(diff) > 4) {
      isDraggingRef.current = true;
      if (!isDragging) setIsDragging(true);
      roundelsRef.current.scrollLeft = scrollLeftStartRef.current - diff;
    }
  };

  const handlePointerUp = () => {
    isMouseDownRef.current = false;
    setIsDragging(false);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 150);
  };

  // Category roundels data (real online food/spice photography)
  const roundels = [
    { id:'all', name:'All Pickles', mobileName:'All', isAll: true, image:'/images/categories/real/all.jpg', slug:'all' },
    { id:'mango', name:'Mango Pickle', mobileName:'Mango', image:'/images/categories/real/mango.jpg', slug:'mango' },
    { id:'nimbu', name:'Lemon Pickle', mobileName:'Lemon', image:'/images/categories/real/nimbu.jpg', slug:'nimbu' },
    { id:'mirchi', name:'Red Chilli', mobileName:'Red Chilli', image:'/images/categories/real/red-mirch.jpg', slug:'red-mirch' },
    { id:'green-mirch', name:'Green Chilli', mobileName:'Green Chilli', image:'/images/categories/real/green-mirch.jpg', slug:'green-mirch' },
    { id:'mixed', name:'Mixed Pickle', mobileName:'Mixed', image:'/images/categories/real/mixed.jpg', slug:'mix' },
    { id:'garlic', name:'Garlic Pickle', mobileName:'Garlic', image:'/images/categories/real/garlic.jpg', slug:'garlic' },
    { id:'methi', name:'Methi Pickle', mobileName:'Methi', image:'/images/categories/real/methi.jpg', slug:'methi' },
    { id:'heritage', name:'Heritage Achar', mobileName:'Heritage', image:'/images/categories/real/heritage.jpg', slug:'heritage' },
    { id:'jain', name:'Jain Special', mobileName:'Jain', image:'/images/categories/real/jain.jpg', slug:'jain' },
    { id:'festive', name:'Festive Hampers', mobileName:'Festive', image:'/images/categories/real/festive.jpg', slug:'festive' },
    { id:'more', name:'All Categories', mobileName:'More', isMore: true, icon: MoreHorizontal, slug:'all-categories' }
  ];

  // Filter products when search changes (searches name, hindiName, category, tagline, description, ingredients)
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length >= 1) {
      const q = trimmed.toLowerCase();
      const filtered = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        (p.hindiName && p.hindiName.includes(trimmed)) ||
        (p.categoryName && p.categoryName.toLowerCase().includes(q)) ||
        (p.tagline && p.tagline.toLowerCase().includes(q)) ||
        (p.shortDesc && p.shortDesc.toLowerCase().includes(q)) ||
        (Array.isArray(p.ingredients) && p.ingredients.some(ing => ing.toLowerCase().includes(q)))
      ).slice(0, 6);
      setSearchResults(filtered);
      setIsSearchOpen(true);
    } else {
      setSearchResults([]);
      setIsSearchOpen(false);
    }
  }, [searchQuery]);

  // Click outside search
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProduct = (productId) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    onNavigate('product-detail', { productId });
  };

  const handleRoundelClick = (item) => {
    if (isDraggingRef.current) return;
    if (item.isAll) {
      onNavigate('all-products');
    } else if (item.isMore) {
      onNavigate('all-categories');
    } else {
      onNavigate('category', { categoryId: item.slug });
    }
  };

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      openAuthModal(() => {
        onNavigate('account', { tab:'menu'});
      });
    } else {
      onNavigate('account', { tab:'menu'});
    }
  };

  const cartBadgeCount = totalItemsCount;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#E5D9C5] shadow-sm">
        
        {/* 1. Main Header Row (High Contrast & Crisp Text) */}
        <div className="max-w-[1360px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <div className="flex items-center justify-between gap-2 sm:gap-6">
            
            {/* Brand Logo (Left) */}
            <div className="shrink-0">
              <BrandLogo 
                variant="full" 
                onClick={() => onNavigate('home')} 
              />
            </div>

            {/* Mobile Compact Search Input (In Navbar Row) */}
            {currentView !== 'account' && (
              <div className="md:hidden flex-1 min-w-0 max-w-[128px] sm:max-w-[175px]">
                <div className="relative w-full">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => searchQuery.trim().length >= 1 && setIsSearchOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && searchResults.length > 0) {
                        handleSelectProduct(searchResults[0].id);
                      }
                    }}
                    placeholder="Search..."
                    className="w-full bg-gray-50 border border-gray-200 focus:border-[#B45309] rounded-full pl-7 pr-6 py-1 text-[11px] text-[#1F110B] placeholder-gray-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#B45309]/20"
                  />
                  <Search className="w-3 h-3 text-gray-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 bg-gray-200 rounded-full w-4 h-4 flex items-center justify-center"
                      aria-label="Clear search"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Desktop Search Bar (Hidden on Account/Orders/Settings pages) */}
            {currentView !== 'account' && (
            <div ref={searchRef} className="hidden md:flex flex-1 min-w-[180px] max-w-sm lg:max-w-md mx-2 lg:mx-4 relative">
              <div className="relative w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => searchQuery.trim().length >= 1 && setIsSearchOpen(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && searchResults.length > 0) {
                      handleSelectProduct(searchResults[0].id);
                    }
                  }}
                  placeholder="Search pickles..."
                  className="w-full bg-white hover:bg-gray-50/60 focus:bg-white border border-gray-200 focus:border-[#B45309] focus:ring-2 focus:ring-[#B45309]/15 rounded-full pl-9 pr-8 py-2 text-xs lg:text-sm text-[#1F110B] placeholder-gray-400 font-medium transition-all outline-none shadow-2xs"
                />
                <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black bg-gray-100 hover:bg-gray-200 rounded-full w-5 h-5 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Detailed Search Dropdown Results */}
              {isSearchOpen && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <>
                      <div className="px-3.5 py-2 text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                        <span>Matching Pickles ({searchResults.length})</span>
                        <button
                          onClick={() => { setIsSearchOpen(false); onNavigate('all-products'); }}
                          className="text-[#B45309] hover:underline normal-case font-semibold cursor-pointer"
                        >
                          View all
                        </button>
                      </div>
                      <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                        {searchResults.map(p => {
                          const discountPct = p.mrp && p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
                          return (
                            <button
                              key={p.id}
                              onClick={() => handleSelectProduct(p.id)}
                              className="w-full text-left p-3 hover:bg-gray-50 flex items-center gap-3 transition-colors group cursor-pointer"
                            >
                              <img 
                                src={p.image} 
                                alt={p.name} 
                                className="w-11 h-11 object-cover rounded-xl border border-gray-200 shrink-0" 
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <h4 className="text-xs sm:text-sm font-bold text-[#1F110B] truncate group-hover:text-[#B45309]">{p.name}</h4>
                                  {p.categoryName && (
                                    <span className="text-[10px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-md shrink-0">
                                      {p.categoryName}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 text-xs mt-0.5">
                                  <span className="text-[#15803D] font-bold">₹{p.price}</span>
                                  {p.mrp > p.price && (
                                    <span className="line-through text-gray-400 text-[11px]">₹{p.mrp}</span>
                                  )}
                                  {discountPct > 0 && (
                                    <span className="text-[10px] font-semibold text-[#B45309]">{discountPct}% OFF</span>
                                  )}
                                </div>
                              </div>
                              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#1F110B] transition-all shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <div className="p-4 text-center text-xs text-gray-500">
                      No pickles found for "<span className="font-semibold text-[#1F110B]">{searchQuery}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>
            )}

            {/* Desktop Navigation Links & Actions */}
            <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
              {[
                { label: 'Home', view: 'home' },
                { label: 'All Pickles', view: 'all-products' },
                { label: 'Combo', view: 'combo-builder' },
                { label: 'Offers', view: 'offers' },
                { label: 'Our Story', view: 'our-story' },
                { label: 'Reviews', view: 'reviews' },
              ].map((item) => {
                const isActive = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => onNavigate(item.view)}
                    className={`text-xs lg:text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer px-1.5 py-1 rounded-lg ${
                      isActive
                        ? 'text-[#B45309] bg-amber-50'
                        : 'text-[#1F110B] hover:text-[#B45309]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="h-4 w-px bg-gray-200 mx-0.5" />

              <button
                onClick={openCart}
                className="relative p-2 text-[#1F110B] hover:text-[#B45309] hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
                aria-label="Open Cart"
                title="Cart"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.9]" />
                {cartBadgeCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B45309] text-white text-[10px] font-bold flex items-center justify-center">
                    {cartBadgeCount}
                  </span>
                )}
              </button>

              <button
                onClick={handleProfileClick}
                className={`p-2 rounded-full transition-colors cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'account'
                    ? 'text-[#B45309] bg-amber-50'
                    : 'text-[#1F110B] hover:text-[#B45309] hover:bg-gray-50'
                }`}
                aria-label="Account"
                title="Account"
              >
                <User className="w-5 h-5 stroke-[1.9]" />
              </button>
            </div>

            {/* Mobile: Hamburger Button (Right) */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-1.5 text-[#1F110B] hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6 stroke-[2]" />
            </button>

          </div>

          {/* Mobile Search Dropdown (Results from Compact Navbar Search) */}
          {currentView !== 'account' && isSearchOpen && (
            <div className="md:hidden mt-2 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              {searchResults.length > 0 ? (
                searchResults.slice(0, 5).map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectProduct(p.id)}
                    className="w-full text-left p-2.5 hover:bg-gray-50 flex items-center gap-2.5 border-b border-gray-100 last:border-b-0"
                  >
                    <img src={p.image} alt={p.name} className="w-9 h-9 object-cover rounded-lg border border-gray-200 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#1F110B] truncate">{p.name}</p>
                      <div className="flex items-center gap-1.5 text-[11px]">
                        <span className="text-[#15803D] font-bold">₹{p.price}</span>
                        {p.mrp > p.price && <span className="line-through text-gray-400 text-[10px]">₹{p.mrp}</span>}
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  </button>
                ))
              ) : (
                <div className="p-3 text-center text-xs text-gray-500">
                  No pickles found for "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* 2. Visual Category Icons Strip - Larger Crisp Colorful Icons */}
      {(currentView ==='home'|| !currentView) && (
        <nav aria-label="Pickle Categories" className="relative z-20 bg-white border-b border-gray-100 select-none">
          <div className="max-w-[1360px] mx-auto px-2 sm:px-4 lg:px-6 py-2.5 sm:py-3">
            <div 
              ref={roundelsRef}
              onMouseDown={handlePointerDown}
              onMouseMove={handlePointerMove}
              onMouseUp={handlePointerUp}
              onMouseLeave={handlePointerUp}
              onTouchStart={handlePointerDown}
              onTouchMove={handlePointerMove}
              onTouchEnd={handlePointerUp}
              onScroll={handleScroll}
              className={`flex items-start justify-start lg:justify-between gap-2 sm:gap-3 lg:gap-1.5 overflow-x-auto no-scrollbar px-1 cursor-grab active:cursor-grabbing select-none ${
                isDragging ?'scroll-auto':'scroll-smooth'
              }`}
              style={{
                touchAction:'pan-x pan-y',
                WebkitOverflowScrolling:'touch',
                overscrollBehaviorX:'contain'
              }}
            >
              {roundels.map((cat) => {
                const IconComponent = cat.icon || LayoutGrid;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleRoundelClick(cat)}
                    style={{ touchAction:'pan-x pan-y'}}
                    className="flex flex-col items-center group shrink-0 focus:outline-none cursor-pointer min-w-[72px] sm:min-w-[80px] lg:min-w-[82px] xl:min-w-[92px] px-0.5 text-center transition-colors"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[66px] lg:h-[66px] aspect-square shrink-0 rounded-full bg-white border border-gray-200 shadow-sm overflow-hidden flex items-center justify-center group-hover:border-[#B45309] group-hover:scale-105 transition-all pointer-events-none">
                      {cat.image ? (
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-full h-full object-cover rounded-full"
                          loading="lazy"
                        />
                      ) : (
                        <IconComponent className="w-6 h-6 sm:w-7 sm:h-7 text-gray-700 stroke-[1.75]" />
                      )}
                    </div>

                    <span className="text-[11px] sm:text-xs font-semibold text-[#1F110B] group-hover:text-[#B45309] text-center leading-tight mt-1.5 transition-colors pointer-events-none whitespace-nowrap">
                      <span className="hidden sm:inline">{cat.name}</span>
                      <span className="sm:hidden">{cat.mobileName}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Mobile Drawer Menu (Opens from Right) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end md:hidden">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative w-72 max-w-[82vw] bg-[#FFFDF9] h-full shadow-2xl border-l border-[#E2D6C3] p-5 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2D6C3]">
                <span className="font-serif text-base font-semibold text-[#1F110B]">Menu</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-[#FAF4E6] text-[#2D1810] cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="py-3 divide-y divide-[#F0E6D6]">
                {[
                  { label: 'Home', target: 'home' },
                  { label: 'All Pickles', target: 'all-products' },
                  { label: 'Categories', target: 'all-categories' },
                  { label: 'Combo Packs', target: 'combo-builder' },
                  { label: 'My Orders', target: 'account', params: { tab: 'orders' } },
                  { label: 'Wishlist', target: 'account', params: { tab: 'wishlist' } },
                  { label: 'Support', target: 'account', params: { tab: 'support' } },
                  { label: 'Account & Settings', target: 'account', params: { tab: 'menu' } },
                  { label: 'Our Story', target: 'our-story' },
                  { label: 'Store Location', target: 'store-location' }
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onNavigate(item.target, item.params);
                    }}
                    className="w-full text-left py-3 px-2 text-sm font-medium text-[#1F110B] hover:text-[#9A4707] hover:bg-[#FAF4E6] rounded-lg transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
