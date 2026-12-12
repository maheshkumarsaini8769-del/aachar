import React, { useState } from'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  Check, 
  Truck,
  Sparkles
} from'lucide-react';
import { useCart } from'../../context/CartContext';
import { useAuth } from'../../context/AuthContext';
import { products } from'../../data/products';

export const CartDrawer = ({ onNavigate }) => {
  const { 
    isCartOpen, 
    closeCart, 
    cartItems, 
    addToCart,
    updateQuantity, 
    removeFromCart, 
    subtotal, 
    totalMrp, 
    discountAmount, 
    shippingFee, 
    isFreeShipping, 
    finalTotal,
    appliedCoupon,
    pendingCoupon,
    couponError,
    applyCoupon,
    removeCoupon
  } = useCart();

  const { isLoggedIn, openAuthModal } = useAuth();
  const [couponInput, setCouponInput] = useState('');

  const AVAILABLE_COUPONS = [
    { code:'DESI10', label:'10% OFF', minOrder: 300, desc:'Min order ₹300'},
    { code:'FESTIVE15', label:'15% OFF', minOrder: 500, desc:'Min order ₹500'},
    { code:'FREESHIP', label:'FREE SHIP', minOrder: 299, desc:'Min order ₹299'},
    { code:'BUY3GET1', label:'25% OFF', minOrder: 600, desc:'Min order ₹600'}
  ];

  const handleQuickApply = (code) => {
    setCouponInput(code);
    applyCoupon(code);
  };

  if (!isCartOpen) return null;

  const freeShippingThreshold = 499;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (applyCoupon(couponInput)) {
      setCouponInput('');
    }
  };

  const handleProceedCheckout = () => {
    closeCart();
    if (!isLoggedIn) {
      openAuthModal(() => {
        onNavigate('checkout');
      });
    } else {
      onNavigate('checkout');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Clean Pure-White Cart Drawer */}
      <div 
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10 border-l border-gray-200 animate-slide-left overflow-hidden"
      >
        
        {/* Header */}
        <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-[#1F110B] shrink-0">
              <ShoppingBag className="w-4 h-4 text-[#B45309]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#1F110B] leading-tight">
                Your Achar Basket
              </h3>
              <span className="text-xs font-medium text-gray-500">
                {cartItems.length} {cartItems.length === 1 ?'item':'items'}
              </span>
            </div>
          </div>
          <button 
            onClick={closeCart}
            className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#1F110B] rounded-full transition-colors cursor-pointer"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 z-10">
          <div className="flex items-center justify-between text-xs font-semibold text-gray-700 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#B45309]" />
              {isFreeShipping ? (
                <span className="text-[#15803D] font-bold">You unlocked FREE Pan-India Delivery!</span>
              ) : (
                <span>Add <strong className="text-[#B45309]">₹{remainingForFreeShipping}</strong> more for <strong className="text-[#15803D]">FREE Delivery</strong></span>
              )}
            </span>
            <span className="font-bold text-[#B45309]">{freeShippingProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-[#15803D] h-full rounded-full transition-all duration-300"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 relative z-10 bg-white">
          {cartItems.length === 0 ? (
            <div className="text-center py-14 space-y-4 bg-white rounded-2xl p-6 border border-gray-200 my-4">
              <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-gray-200 bg-gray-50">
                <ShoppingBag className="w-7 h-7 text-[#B45309]" />
              </div>
              <h4 className="font-serif text-xl font-bold text-[#1F110B]">Your basket is empty</h4>
              <p className="text-xs sm:text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
                Explore our traditional homemade pickles and add your favorites to the cart.
              </p>
              <button
                onClick={() => { closeCart(); onNavigate('all-products'); }}
                className="px-6 py-2.5 bg-[#1F110B] hover:bg-[#B45309] text-white rounded-full font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Browse All Achar
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div 
                key={item.id}
                className="bg-white rounded-xl p-3 border border-gray-200 flex gap-3 hover:border-gray-300 transition-all group"
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg border border-gray-200 bg-gray-50 shrink-0" 
                />

                {/* Info */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs sm:text-sm font-bold text-[#1F110B] line-clamp-1 leading-snug">
                        {item.name}
                      </h4>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-stone-400 hover:text-red-600 p-1 transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="inline-block text-[11px] font-medium text-gray-600 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded mt-1">
                      Pack: {item.size}
                    </span>
                    {item.customNote && (
                      <div className="mt-1 text-[10px] font-bold text-yellow-800 bg-yellow-100 border border-yellow-300 px-2 py-0.5 rounded-md leading-snug w-fit">
                        Custom: {item.customNote}
                      </div>
                    )}
                  </div>

                  {/* Quantity & Price */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-gray-200 text-[#1F110B] rounded-l-lg transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-[#1F110B] min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-gray-200 text-[#1F110B] rounded-r-lg transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-xs sm:text-sm font-extrabold text-[#15803D]">
                        ₹{item.price * item.quantity}
                      </span>
                      {item.mrp && item.mrp > item.price && (
                        <span className="block text-[10px] text-gray-400 line-through">
                          ₹{item.mrp * item.quantity}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-white border-t border-gray-200 space-y-3 z-10 shadow-lg">
            
            {/* Coupon Bar */}
            <div className="space-y-1.5 pt-0.5">
              {appliedCoupon ? (
                <div className="flex items-center justify-between px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-900 font-semibold truncate">
                    <Check className="w-3.5 h-3.5 text-emerald-700 stroke-[2.5] shrink-0" />
                    <span className="font-mono font-bold text-emerald-950 text-[11px] bg-emerald-100 px-1.5 py-0.5 rounded">
                      {appliedCoupon.code}
                    </span>
                    <span className="text-[11px] truncate">
                      Applied! Saved ₹{discountAmount}
                    </span>
                  </div>
                  <button 
                    type="button"
                    onClick={removeCoupon}
                    className="text-red-600 hover:text-red-800 font-bold text-[11px] ml-2 shrink-0 cursor-pointer hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : pendingCoupon ? (() => {
                const amountNeeded = Math.max(0, pendingCoupon.minOrder - subtotal);
                const inCartIds = new Set(cartItems.map(i => i.productId));
                const candidates = products.filter(p => !inCartIds.has(p.id) && p.packSizes?.length);
                const pool = candidates.length > 0 ? candidates : products.filter(p => p.packSizes?.length);
                let bestMatch = null;
                for (const p of pool) {
                  const sorted = [...p.packSizes].sort((a, b) => a.price - b.price);
                  const pack = sorted.find(s => s.price >= amountNeeded) || sorted[sorted.length - 1];
                  if (pack && (!bestMatch || (pack.price >= amountNeeded && pack.price < bestMatch.pack.price))) {
                    bestMatch = { product: p, pack };
                  }
                }
                return (
                  <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-xl text-xs space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-amber-950 font-semibold min-w-0">
                        <Tag className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                        <span className="font-mono font-bold text-amber-950 bg-amber-100 px-1.5 py-0.5 rounded shrink-0">
                          {pendingCoupon.code}
                        </span>
                        <span className="text-amber-900 truncate">
                          Add ₹{amountNeeded} more to unlock!
                        </span>
                      </div>
                      <button 
                        type="button"
                        onClick={removeCoupon}
                        className="text-gray-500 hover:text-red-700 font-semibold shrink-0 cursor-pointer hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                    {bestMatch && (
                      <div className="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-lg border border-amber-200">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#1F110B] truncate">
                            {bestMatch.product.name} ({bestMatch.pack.size})
                          </p>
                          <p className="text-xs text-gray-500">₹{bestMatch.pack.price}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(bestMatch.product, bestMatch.pack.size, 1)}
                          className="px-2.5 py-1 bg-[#1F110B] hover:bg-[#B45309] text-white rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                        >
                          + Add ₹{bestMatch.pack.price}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })() : (
                <>
                  <form onSubmit={handleApplyCoupon} className="relative flex items-center">
                    <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Coupon code (e.g. DESI10)"
                      className="w-full bg-gray-50 hover:bg-white focus:bg-white border border-gray-200 focus:border-[#1F110B] rounded-full pl-9 pr-20 py-1.5 text-xs text-[#1F110B] uppercase font-bold tracking-wider placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-gray-400 focus:outline-none transition-all"
                    />
                    <button
                      type="submit"
                      disabled={!couponInput.trim()}
                      className="absolute right-1 px-3 py-1 bg-[#1F110B] hover:bg-[#B45309] disabled:opacity-40 text-white rounded-full text-[11px] font-bold transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>

                  {/* Coupon Micro-Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
                    <span className="text-[10px] font-semibold text-gray-500 shrink-0">Offers:</span>
                    {AVAILABLE_COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleQuickApply(c.code)}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300 text-[10px] text-[#1F110B] transition-all cursor-pointer shrink-0 active:scale-95"
                      >
                        <span className="font-mono font-bold text-[#B45309]">{c.code}</span>
                        <span className="text-gray-500 font-medium">({c.label})</span>
                      </button>
                    ))}
                  </div>
                </>
              )}

              {couponError && (
                <p className="text-[10px] text-red-600 font-bold px-2 py-0.5 leading-tight">{couponError}</p>
              )}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-1 text-xs text-gray-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1F110B]">₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#15803D] font-semibold">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-[#1F110B]">
                  {shippingFee === 0 ? <span className="text-[#15803D] font-bold">FREE</span> : `₹${shippingFee}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between text-sm font-bold text-[#1F110B]">
                <span>Total Amount</span>
                <span className="text-base font-extrabold text-[#15803D]">₹{finalTotal}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={handleProceedCheckout}
                className="w-full bg-[#15803D] hover:bg-[#166534] text-white py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => { closeCart(); onNavigate('cart'); }}
                className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-[#1F110B] py-2 rounded-full font-semibold text-xs transition-colors cursor-pointer"
              >
                View Full Cart Details
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
