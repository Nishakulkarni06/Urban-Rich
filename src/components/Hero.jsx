import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="relative w-full h-[85vh] min-h-[580px] bg-slate-900 overflow-hidden flex items-center">
      
      {/* High-quality background image overlay */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center bg-no-repeat opacity-60 scale-105 transition-transform duration-1000" 
      />
      
      {/* Premium dark gradient overlay (15-20% dark accent tint) */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent z-10" />

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full text-white">
        <div className="max-w-2xl space-y-6">
          
          {/* Eyebrow badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 border border-white/20 text-xs font-semibold uppercase tracking-widest text-slate-200"
          >
            <span>Spring / Summer 2026 Collection</span>
            <ChevronRight className="w-3.5 h-3.5 text-amber-400" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]"
          >
            Elevate Everyday <br />
            <span className="italic font-normal text-slate-200">Fashion</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-lg text-slate-300 font-light max-w-xl leading-relaxed"
          >
            Premium Readymade Clothing For Every Generation. Crafted from 100% organic linen, hand-spun khadi, and ultra-combed cotton.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 pt-4"
          >
            <Link 
              to="/category/men"
              className="inline-flex items-center gap-3 bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-all transform hover:-translate-y-0.5 shadow-lg"
            >
              Shop Men <ArrowRight className="w-4 h-4" />
            </Link>

            <Link 
              to="/category/kids"
              className="inline-flex items-center gap-3 bg-transparent text-white border border-white/40 hover:bg-white/10 px-8 py-4 text-xs font-bold uppercase tracking-widest backdrop-blur-sm transition-all"
            >
              Shop Kids <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Decorative Brand Tagline at bottom right */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex items-center gap-4 text-white/50 text-[10px] uppercase font-bold tracking-widest">
        <span>Handcrafted Craftsmanship</span>
        <span>•</span>
        <span>Sustainable Fabrics</span>
      </div>

    </div>
  );
};
