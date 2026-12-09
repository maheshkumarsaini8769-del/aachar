import React from 'react';
import { Grid, Package, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export const MobileBottomNav = ({ currentView, onNavigate }) => {
  const { totalItemsCount, openCart } = useCart();
  const { isLoggedIn, openAuthModal } = useAuth();

  return (
    <div className="lg:hidden fixed bottom-3 left-3 right-3 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border border-[#E5D9C5] rounded-[28px] py-2 px-3 shadow-[0_10px_30px_rgba(45,24,16,0.14)]">
      <div className="grid grid-cols-4 text-center items-center">
        
        {/* Achar / Shop All */}
        <button
          onClick={() => onNavigate('all-products')}
          className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all cursor-pointer ${
            currentView === 'all-products'
              ? 'text-[#B45309] font-bold'
              : 'text-[#6E5246] hover:text-[#1F110B]'
          }`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-xs mt-0.5 font-medium">Achar</span>
        </button>

        {/* Simple Combo Button */}
        <button
          onClick={() => onNavigate('combo-builder')}
          className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all cursor-pointer ${
            currentView === 'combo-builder'
              ? 'text-[#B45309] font-bold'
              : 'text-[#6E5246] hover:text-[#1F110B]'
          }`}
        >
          <Package className="w-5 h-5" />
          <span className="text-xs mt-0.5 font-medium">Combo</span>
        </button>

        {/* Cart */}
        <button
          onClick={openCart}
          className="flex flex-col items-center justify-center py-1 rounded-2xl text-[#6E5246] hover:text-[#1F110B] relative cursor-pointer"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-[#E53935] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItemsCount}
              </span>
            )}
          </div>
          <span className="text-xs mt-0.5 font-medium">Cart</span>
        </button>

        {/* Account / Profile */}
        <button
          onClick={() => {
            if (!isLoggedIn) {
              openAuthModal(() => onNavigate('account'));
            } else {
              onNavigate('account');
            }
          }}
          className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all cursor-pointer ${
            currentView === 'account'
              ? 'text-[#B45309] font-bold'
              : 'text-[#6E5246] hover:text-[#1F110B]'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-xs mt-0.5 font-medium">{isLoggedIn ? 'Account' : 'Profile'}</span>
        </button>

      </div>
    </div>
  );
};
