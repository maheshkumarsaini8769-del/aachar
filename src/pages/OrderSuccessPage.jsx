import React, { useEffect } from'react';
import { CheckCircle2, Truck, ArrowRight, ShoppingBag, MapPin, PackageCheck } from'lucide-react';
import confetti from'canvas-confetti';

export const OrderSuccessPage = ({ orderId ='ORD123456789', orderSummary, onNavigate }) => {
  useEffect(() => {
    // Fire festive celebration confetti!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log(e);
    }
  }, []);

  const firstItem = orderSummary?.items?.[0];

  return (
    <div className="bg-white min-h-screen py-8 pb-28">
      <div className="max-w-lg mx-auto px-4 text-center">
        
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm space-y-5">
          
          {/* Green Checkmark */}
          <div className="w-16 h-16 bg-emerald-50 text-[#15803D] rounded-full mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-[#15803D]" />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F110B]">
              Order Placed!
            </h1>
            <div className="inline-block bg-gray-100 border border-gray-200 px-3 py-1 rounded-full text-xs font-mono font-bold text-[#1F110B]">
              Order #{orderId}
            </div>
            <p className="text-xs text-gray-500 pt-1">
              Your order is confirmed and will be dispatched soon.
            </p>
          </div>

          {/* Ordered Product Preview */}
          {firstItem && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 text-left">
              <img
                src={firstItem.image}
                alt={firstItem.name}
                className="w-14 h-14 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-[#1F110B] truncate">
                  {firstItem.name}
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">
                  {firstItem.size} × {firstItem.quantity}
                  {orderSummary.items.length > 1 ? ` + ${orderSummary.items.length - 1} more` : ''}
                </p>
              </div>
              <span className="text-xs font-bold text-[#15803D] shrink-0">
                ₹{orderSummary.total}
              </span>
            </div>
          )}

          {/* Delivery Details Summary */}
          {orderSummary && (
            <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 text-left text-xs space-y-1.5">
              <div className="text-gray-600 leading-relaxed">
                <strong className="text-[#1F110B]">Delivery to:</strong> {orderSummary.address?.fullName}, {orderSummary.address?.addressLine}, {orderSummary.address?.city} ({orderSummary.address?.pincode})
              </div>
              <div className="text-[#15803D] font-semibold flex items-center gap-1.5 pt-0.5">
                <Truck className="w-4 h-4 shrink-0" />
                <span>Estimated delivery: 2–3 days</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              onClick={() => onNavigate('account', { tab:'orders', activeOrderId: orderId })}
              className="w-full bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] py-3 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              <span>Track Order</span>
            </button>

            <button
              onClick={() => onNavigate('home')}
              className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-[#1F110B] py-2.5 rounded-full font-semibold text-xs transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
