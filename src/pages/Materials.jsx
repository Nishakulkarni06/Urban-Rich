import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MATERIALS_INFO } from '../data/categories';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Sparkles, CheckCircle2, Feather } from 'lucide-react';

export const Materials = () => {
  const [searchParams] = useSearchParams();
  const activeMaterialParam = searchParams.get('material') || 'linen';
  const [activeTab, setActiveTab] = useState(activeMaterialParam.toLowerCase());

  const { products } = useShop();

  const currentMaterial = MATERIALS_INFO.find(m => m.id === activeTab) || MATERIALS_INFO[0];
  
  const materialProducts = products.filter(
    p => p.material.toLowerCase() === activeTab.toLowerCase()
  );

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">Material Science & Craftsmanship</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold text-slate-900 mt-2 mb-4">Fabric Collections</h1>
          <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
            Every thread tells a story. Discover the organic origins, thermoregulation benefits, and styling recommendations behind our signature luxury textiles.
          </p>
        </div>

        {/* Material Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16 border-b border-slate-200 pb-6">
          {MATERIALS_INFO.map((mat) => (
            <button
              key={mat.id}
              onClick={() => setActiveTab(mat.id)}
              className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === mat.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {mat.name}
            </button>
          ))}
        </div>

        {/* Active Material Showcase Hero */}
        <div className="bg-slate-900 text-white p-8 sm:p-12 mb-20 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2 space-y-6 z-10">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 text-white">
              <Feather className="w-3.5 h-3.5 text-amber-300" /> Artisan Fabric Spotlight
            </span>
            
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold">{currentMaterial.name}</h2>
            <p className="text-sm font-light text-slate-300 italic">"{currentMaterial.tagline}"</p>
            <p className="text-xs text-slate-300 leading-relaxed">{currentMaterial.description}</p>

            {/* Fabric Benefits */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">Fabric Benefits</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {currentMaterial.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Style Suggestion */}
            <div className="bg-white/10 backdrop-blur-md p-4 border-l-2 border-amber-400 text-xs">
              <span className="font-bold text-white uppercase tracking-wider block mb-1">Styling Concierge Note:</span>
              <p className="text-slate-200">{currentMaterial.styleTip}</p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 h-80 lg:h-96 relative z-10 overflow-hidden shadow-2xl">
            <img 
              src={currentMaterial.heroImage} 
              alt={currentMaterial.name}
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* Featured Products in this Material */}
        <div>
          <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
            <h3 className="font-serif text-2xl font-bold text-slate-900">
              Featured {currentMaterial.name} Garments
            </h3>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              {materialProducts.length} Items Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {materialProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
