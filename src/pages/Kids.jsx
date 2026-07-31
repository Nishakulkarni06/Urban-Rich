import React from 'react';
import { Link } from 'react-router-dom';
import { ProductList } from './ProductList';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Kids = () => {
  return (
    <div className="space-y-12 py-8 bg-white">
      {/* Kids Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-900 text-white p-8 sm:p-12 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 text-white">
              <Sparkles className="w-3 h-3 text-amber-300" /> Gentle & Pure Fabrics
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold tracking-tight">
              Dominal Junior
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Skin-safe organic cotton, breathable linen, and artisanal Khadi outfits engineered for uninhibited movement, playful charm, and pure comfort.
            </p>
            <div className="flex gap-4 pt-2">
              <Link 
                to="/category/boys"
                className="bg-white text-slate-900 px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors flex items-center gap-2"
              >
                Explore Boys <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link 
                to="/category/girls"
                className="bg-transparent border border-white text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                Explore Girls <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4 relative z-10">
            <Link to="/category/boys" className="group relative h-48 overflow-hidden bg-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80" 
                alt="Boys Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-slate-950/40 p-4 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Section</span>
                <h3 className="font-serif text-xl font-bold">Boys Apparel</h3>
              </div>
            </Link>

            <Link to="/category/girls" className="group relative h-48 overflow-hidden bg-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80" 
                alt="Girls Collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-slate-950/40 p-4 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-300">Section</span>
                <h3 className="font-serif text-xl font-bold">Girls Apparel</h3>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Product Listing */}
      <ProductList defaultCategory="Kids" />
    </div>
  );
};
