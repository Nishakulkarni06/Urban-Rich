import React from 'react';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Lookbook = () => {
  const { setQuickViewProduct, products } = useShop();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">Editorial Stories</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-extrabold text-slate-900 mt-2 mb-4">Fashion Lookbook</h2>
          <p className="text-xs sm:text-sm text-slate-500 uppercase tracking-widest font-medium">
            Visual tales of craftsmanship, textures, and modern elegance
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="space-y-24">
          {LOOKBOOK_ITEMS.map((item, index) => (
            <div 
              key={item.id}
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-7/12 relative group overflow-hidden bg-slate-100 aspect-[4/3]">
                <img 
                  src={item.mainImage} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/30 transition-colors" />
                
                {/* Season Tag */}
                <span className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5">
                  {item.season}
                </span>
              </div>

              {/* Text & Shop Look Side */}
              <div className="w-full lg:w-5/12 space-y-6">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                  Lookbook Vol. 0{index + 1}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  {item.title}
                </h3>
                <blockquote className="font-serif italic text-slate-600 text-base leading-relaxed border-l-2 border-slate-900 pl-4">
                  "{item.quote}"
                </blockquote>

                {/* Tagged Items */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <span className="block text-xs font-bold uppercase tracking-widest text-slate-900">
                    Featured In This Look
                  </span>
                  {item.taggedProducts.map((p) => {
                    const fullProduct = products.find(prod => prod.id === p.id);
                    return (
                      <div 
                        key={p.id}
                        className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 hover:border-slate-400 transition-colors"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500">₹{p.price.toLocaleString('en-IN')}</p>
                        </div>
                        {fullProduct && (
                          <button
                            onClick={() => setQuickViewProduct(fullProduct)}
                            className="bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-2 flex items-center gap-1"
                          >
                            <ShoppingBag className="w-3 h-3" /> Shop Look
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
