import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { MegaMenu } from './MegaMenu';

export const Navbar = () => {
  const { wishlist, cartCount, setIsCartOpen } = useShop();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/all?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand-dark text-white text-[11px] font-medium tracking-widest uppercase py-2 px-4 text-center border-b border-slate-800">
        <span>Complimentary Worldwide Express Shipping on Orders Above ₹3,000</span>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Left: Mobile Menu Button & Brand Logo */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-slate-800 hover:text-black"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <Link to="/" className="flex flex-col group">
                <span className="font-serif text-2xl sm:text-3xl font-extrabold tracking-widest text-slate-900 group-hover:opacity-80 transition-opacity">
                  DOMINAL
                </span>
                <span className="text-[9px] tracking-[0.3em] font-semibold text-slate-500 uppercase -mt-1">
                  Luxury Apparel
                </span>
              </Link>
            </div>

            {/* Middle: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link 
                to="/category/men" 
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all"
              >
                Men
              </Link>

              {/* Mega Menu Trigger */}
              <div 
                className="relative py-2"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                <button 
                  className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all"
                >
                  Categories <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <Link 
                to="/category/kids" 
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all"
              >
                Kids
              </Link>

              <Link 
                to="/materials" 
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all"
              >
                Materials
              </Link>

              <Link 
                to="/category/all?filter=new" 
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-amber-500" /> New Arrivals
              </Link>

              <Link 
                to="/category/all?filter=bestseller" 
                className="text-xs font-semibold uppercase tracking-widest text-slate-800 hover:text-black py-2 border-b-2 border-transparent hover:border-black transition-all"
              >
                Best Sellers
              </Link>

              <Link 
                to="/category/all?filter=sale" 
                className="text-xs font-bold uppercase tracking-widest text-rose-600 hover:text-rose-700 py-2 border-b-2 border-transparent hover:border-rose-600 transition-all"
              >
                Sale
              </Link>
            </nav>

            {/* Right: Actions (Search, Wishlist, Cart, Profile) */}
            <div className="flex items-center gap-5 sm:gap-6">
              
              {/* Search Toggle */}
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-1.5 text-slate-800 hover:text-black transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Icon */}
              <Link 
                to="/wishlist" 
                className="relative p-1.5 text-slate-800 hover:text-black transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-slate-900 text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart Icon */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-1.5 text-slate-800 hover:text-black transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-slate-900 text-white font-bold text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* User Profile */}
              <button 
                className="hidden sm:block p-1.5 text-slate-800 hover:text-black transition-colors"
                aria-label="Profile"
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mega Menu Dropdown */}
        {isMegaMenuOpen && (
          <MegaMenu onClose={() => setIsMegaMenuOpen(false)} />
        )}
      </header>

      {/* Inline Search Bar Modal */}
      {isSearchOpen && (
        <div className="bg-slate-900 text-white py-6 px-4 border-b border-slate-800 animate-fadeIn relative z-50">
          <div className="max-w-4xl mx-auto flex items-center gap-4">
            <Search className="w-6 h-6 text-slate-400" />
            <form onSubmit={handleSearchSubmit} className="flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product, material (Linen, Khadi, Cotton) or category..."
                className="w-full bg-transparent text-lg text-white placeholder-slate-400 focus:outline-none tracking-wide"
                autoFocus
              />
            </form>
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="text-slate-400 hover:text-white text-xs uppercase font-bold tracking-widest"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col p-6 overflow-y-auto lg:hidden">
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <span className="font-serif text-xl font-bold tracking-widest">DOMINAL</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="py-6 space-y-6">
            <Link to="/category/men" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-bold uppercase tracking-wider text-slate-900">Men Collection</Link>
            <div className="pl-4 space-y-3 border-l border-slate-200">
              <Link to="/category/kids" onClick={() => setIsMobileMenuOpen(false)} className="block text-base font-semibold text-slate-800">Kids Collection</Link>
              <Link to="/category/boys" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm text-slate-600">↳ Boys</Link>
              <Link to="/category/girls" onClick={() => setIsMobileMenuOpen(false)} className="block text-sm text-slate-600">↳ Girls</Link>
            </div>
            <Link to="/materials" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-bold uppercase tracking-wider text-slate-900">Cloth Materials</Link>
            <div className="pl-4 space-y-2 border-l border-slate-200 text-sm text-slate-600">
              <Link to="/materials?material=linen" onClick={() => setIsMobileMenuOpen(false)} className="block">European Linen</Link>
              <Link to="/materials?material=cotton" onClick={() => setIsMobileMenuOpen(false)} className="block">Pure Combed Cotton</Link>
              <Link to="/materials?material=khadi" onClick={() => setIsMobileMenuOpen(false)} className="block">Handwoven Khadi</Link>
              <Link to="/materials?material=rayon" onClick={() => setIsMobileMenuOpen(false)} className="block">Silky Rayon</Link>
            </div>
            <Link to="/category/all?filter=new" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-bold uppercase tracking-wider text-slate-900">New Arrivals</Link>
            <Link to="/category/all?filter=bestseller" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-bold uppercase tracking-wider text-slate-900">Best Sellers</Link>
            <Link to="/wishlist" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-bold uppercase tracking-wider text-slate-900">Wishlist ({wishlist.length})</Link>
          </div>
        </div>
      )}
    </>
  );
};
