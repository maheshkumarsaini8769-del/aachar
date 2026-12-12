import React, { useState } from'react';
import { Tag, Sparkles, Copy, Check, ChevronRight, ArrowRight } from'lucide-react';
import { offers } from'../data/offers';
import { useCart } from'../context/CartContext';

export const OffersPage = ({ onNavigate }) => {
  const { applyCoupon, openCart } = useCart();
  const [copiedCode, setCopiedCode] = useState('');

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCoupon(code);
    setTimeout(() => setCopiedCode(''), 2000);
  };

  return (
    <div className="bg-white min-h-screen py-6 pb-28">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-5 font-medium">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B45309] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1F110B] font-semibold">Offers</span>
        </div>

        {/* Header */}
        <div className="mb-6 pb-4 border-b border-gray-100">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F110B]">
            Offers & Coupons
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Tap any coupon to copy and apply it to your cart.
          </p>
        </div>

        {/* Offers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
          {offers.map(offer => (
            <div
              key={offer.id}
              className="bg-white rounded-2xl p-5 border border-gray-200 hover:border-[#B45309] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#B45309] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {offer.tag}
                  </span>
                  {offer.hindiTitle && (
                    <span className="text-[11px] text-gray-500 font-medium">
                      {offer.hindiTitle}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1F110B]">
                  {offer.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {offer.description}
                </p>
              </div>

              {/* Coupon Box */}
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                <div className="border border-dashed border-[#B45309] bg-amber-50/50 px-3.5 py-1.5 rounded-lg">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#1F110B] tracking-wider">
                    {offer.code}
                  </span>
                </div>

                <button
                  onClick={() => handleCopy(offer.code)}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                    copiedCode === offer.code
                      ?'bg-[#15803D] text-white'
                      :'bg-[#1F110B] hover:bg-black text-white'
                  }`}
                >
                  {copiedCode === offer.code ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Applied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy & Apply</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Free Shipping Highlight Banner */}
        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-base font-bold text-[#1F110B]">
              Free Delivery Above ₹499
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Applied automatically at checkout.
            </p>
          </div>
          <button
            onClick={() => onNavigate('all-products')}
            className="bg-[#15803D] hover:bg-[#166534] text-white px-5 py-2.5 rounded-full text-xs font-bold shrink-0 transition-colors cursor-pointer self-start sm:self-auto"
          >
            Shop Pickles →
          </button>
        </div>

      </div>
    </div>
  );
};
