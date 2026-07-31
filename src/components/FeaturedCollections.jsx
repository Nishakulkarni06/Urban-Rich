import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { motion } from 'framer-motion';

export const FeaturedCollections = () => {
  const { products } = useShop();
  const [activeTab, setActiveTab] = useState('new');

  const filteredProducts = products.filter(item => {
    if (activeTab === 'new') return item.isNew;
    if (activeTab === 'bestseller') return item.isBestSeller;
    if (activeTab === 'trending') return item.isTrending;
    return true;
  }).slice(0, 8);

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Featured Collections</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">Curated Apparel</h2>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-6 mt-6 md:mt-0 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('new')}
              className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'new'
                  ? 'text-slate-900 border-b-2 border-slate-900'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('bestseller')}
              className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'bestseller'
                  ? 'text-slate-900 border-b-2 border-slate-900'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('trending')}
              className={`pb-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'trending'
                  ? 'text-slate-900 border-b-2 border-slate-900'
                  : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              Trending Now
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10"
        >
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

      </div>
    </section>
  );
};
