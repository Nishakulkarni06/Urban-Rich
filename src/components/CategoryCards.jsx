import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CATEGORIES } from '../data/categories';
import { ArrowRight } from 'lucide-react';

export const CategoryCards = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-slate-100 pb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Curated Collections</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">Trending Categories</h2>
          </div>
          <p className="text-xs text-slate-500 uppercase tracking-widest mt-2 md:mt-0 font-medium">
            Explore handcrafted essentials tailored to perfection
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link 
                to={cat.link}
                className="group relative block h-[420px] w-full overflow-hidden bg-slate-100 rounded-none shadow-sm"
              >
                {/* Background Image with Zoom effect */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Dark Overlay (Default subtle, darker on hover) */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent transition-opacity duration-300 group-hover:from-slate-950/90" />

                {/* Card Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-1">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-bold tracking-tight mb-4">
                    {cat.title}
                  </h3>

                  {/* Shop Now Button (slides up on hover) */}
                  <div className="overflow-hidden">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b-2 border-white pb-1 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      Shop Now <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
