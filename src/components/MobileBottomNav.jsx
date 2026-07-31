import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Grid, Heart, ShoppingBag, User } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const MobileBottomNav = () => {
  const { wishlist, cartCount, setIsCartOpen } = useShop();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden shadow-lg">
      <div className="flex items-center justify-around h-16 px-2">
        
        {/* Home */}
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
              isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
            }`
          }
        >
          <Home className="w-5 h-5 mb-1" />
          <span>Home</span>
        </NavLink>

        {/* Categories */}
        <NavLink 
          to="/materials" 
          className={({ isActive }) => 
            `flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
              isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
            }`
          }
        >
          <Grid className="w-5 h-5 mb-1" />
          <span>Categories</span>
        </NavLink>

        {/* Wishlist */}
        <NavLink 
          to="/wishlist" 
          className={({ isActive }) => 
            `relative flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
              isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
            }`
          }
        >
          <div className="relative">
            <Heart className="w-5 h-5 mb-1" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </div>
          <span>Wishlist</span>
        </NavLink>

        {/* Cart Drawer Trigger */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold tracking-wider text-slate-400 hover:text-slate-700 uppercase"
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5 mb-1" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-slate-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>

        {/* Profile */}
        <NavLink 
          to="/wishlist" 
          className={({ isActive }) => 
            `flex flex-col items-center justify-center w-full h-full text-[10px] font-semibold tracking-wider uppercase transition-colors ${
              isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-700'
            }`
          }
        >
          <User className="w-5 h-5 mb-1" />
          <span>Profile</span>
        </NavLink>

      </div>
    </div>
  );
};
