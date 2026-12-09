import React from'react';
import { Heart, Trash2, ShoppingBag, ChevronRight, ArrowRight } from'lucide-react';
import { useWishlist } from'../context/WishlistContext';
import { useCart } from'../context/CartContext';
import { products } from'../data/products';
import { ProductCard } from'../components/product/ProductCard';

export const WishlistPage = ({ onNavigate, onQuickView }) => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, openCart } = useCart();

  const savedProducts = products.filter(p => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    savedProducts.forEach(p => {
      const defaultPack = p.packSizes?.[1]?.size || p.packSizes?.[0]?.size ||'500 g';
      addToCart(p, defaultPack, 1,'Spice: Medium');
    });
    if (openCart) openCart();
  };

  const handleClearWishlist = () => {
    savedProducts.forEach(p => removeFromWishlist(p.id));
  };

  return (
    <div className="bg-transparent min-h-screen py-8 sm:py-12">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-[#5A493F] mb-6 font-medium">
          <button onClick={() => onNavigate('home')} className="hover:text-[#1E5631] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1F110B] font-semibold">My Wishlist</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2D6C3] mb-8">
          <div>
            <h1 className="font-serif text-2xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
              My Saved Pickles{''}
              <span className="text-base sm:text-lg font-sans font-normal text-[#5A493F] tabular-nums">
                ({savedProducts.length} {savedProducts.length === 1 ?'item':'items'})
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[#5A493F] mt-1.5">
              Your favorite traditional achar jars saved for quick checkout
            </p>
          </div>

          {savedProducts.length > 0 && (
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={handleMoveAllToCart}
                className="inline-flex items-center gap-1.5 bg-[#1E5631] hover:bg-[#174326] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#F5A623]" />
                <span>Add All to Cart</span>
              </button>
              <button
                onClick={handleClearWishlist}
                className="inline-flex items-center gap-1.5 bg-[#FFFDF9] hover:bg-rose-50 text-[#5A493F] hover:text-rose-700 border border-[#E2D6C3] hover:border-rose-200 text-xs sm:text-sm font-medium px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear</span>
              </button>
            </div>
          )}
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-[#FFFDF9] rounded-2xl p-10 sm:p-12 text-center border border-[#E2D6C3] space-y-4 max-w-md mx-auto my-12">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl mx-auto flex items-center justify-center">
              <Heart className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-[#1F110B]">
              Your wishlist is empty
            </h3>
            <p className="text-sm text-[#5A493F] leading-relaxed">
              Tap the heart icon on any pickle card to save it here for later.
            </p>
            <button
              onClick={() => onNavigate('all-products')}
              className="inline-flex items-center gap-2 bg-[#1E5631] hover:bg-[#174326] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Browse All Pickles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {savedProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigate={onNavigate}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
