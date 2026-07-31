import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

export const MegaMenu = ({ onClose }) => {
  return (
    <div 
      className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-10 px-8 z-40 transition-all duration-300 animate-fadeIn"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
        
        {/* Column 1: Men */}
        <div className="col-span-3 space-y-4">
          <Link 
            to="/category/men" 
            onClick={onClose}
            className="text-xs font-bold tracking-widest text-slate-900 uppercase pb-2 border-b border-slate-100 block hover:text-slate-600 transition-colors"
          >
            Men Collection
          </Link>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li><Link to="/category/men?sub=Shirts" onClick={onClose} className="hover:text-slate-900 transition-colors">Oversized Shirts</Link></li>
            <li><Link to="/category/men?sub=Trousers" onClick={onClose} className="hover:text-slate-900 transition-colors">Tailored Trousers & Chinos</Link></li>
            <li><Link to="/category/men?sub=Ethnic" onClick={onClose} className="hover:text-slate-900 transition-colors">Handcrafted Kurtas</Link></li>
            <li><Link to="/category/men?sub=Jackets" onClick={onClose} className="hover:text-slate-900 transition-colors">Denim & Safari Jackets</Link></li>
          </ul>
        </div>

        {/* Column 2: Kids */}
        <div className="col-span-3 space-y-4">
          <Link 
            to="/category/kids" 
            onClick={onClose}
            className="text-xs font-bold tracking-widest text-slate-900 uppercase pb-2 border-b border-slate-100 block hover:text-slate-600 transition-colors"
          >
            Kids Section
          </Link>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Boys</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/category/boys" onClick={onClose} className="hover:text-slate-900 transition-colors">Khadi Sets</Link></li>
                <li><Link to="/category/boys" onClick={onClose} className="hover:text-slate-900 transition-colors">Linen Shorts</Link></li>
                <li><Link to="/category/boys" onClick={onClose} className="hover:text-slate-900 transition-colors">Denim Jackets</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Girls</p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/category/girls" onClick={onClose} className="hover:text-slate-900 transition-colors">Floral Sundresses</Link></li>
                <li><Link to="/category/girls" onClick={onClose} className="hover:text-slate-900 transition-colors">Cotton Frocks</Link></li>
                <li><Link to="/category/girls" onClick={onClose} className="hover:text-slate-900 transition-colors">Linen Dungarees</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Column 3: Cloth Materials */}
        <div className="col-span-3 space-y-4">
          <Link 
            to="/materials" 
            onClick={onClose}
            className="text-xs font-bold tracking-widest text-slate-900 uppercase pb-2 border-b border-slate-100 block hover:text-slate-600 transition-colors"
          >
            Cloth Materials
          </Link>
          <ul className="space-y-2.5 text-sm text-slate-600">
            <li><Link to="/materials?material=linen" onClick={onClose} className="hover:text-slate-900 flex items-center justify-between transition-colors"><span>European Linen</span> <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700">Cooling</span></Link></li>
            <li><Link to="/materials?material=cotton" onClick={onClose} className="hover:text-slate-900 flex items-center justify-between transition-colors"><span>Pure Combed Cotton</span> <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700">Essential</span></Link></li>
            <li><Link to="/materials?material=khadi" onClick={onClose} className="hover:text-slate-900 flex items-center justify-between transition-colors"><span>Hand-spun Khadi</span> <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700">Artisanal</span></Link></li>
            <li><Link to="/materials?material=rayon" onClick={onClose} className="hover:text-slate-900 flex items-center justify-between transition-colors"><span>Silky Rayon</span> <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700">Fluid</span></Link></li>
            <li><Link to="/materials?material=denim" onClick={onClose} className="hover:text-slate-900 flex items-center justify-between transition-colors"><span>Raw Selvedge Denim</span> <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-700">Durable</span></Link></li>
          </ul>
        </div>

        {/* Column 4: Editorial Spotlight Card */}
        <div className="col-span-3 bg-slate-900 text-white p-6 relative overflow-hidden flex flex-col justify-between group">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-2.5 py-1 text-white mb-3">
              <Sparkles className="w-3 h-3 text-amber-300" /> New Arrivals
            </span>
            <h4 className="font-serif text-lg font-normal leading-snug">Spring/Summer '26 Linen Edit</h4>
          </div>
          <div className="relative z-10 mt-6">
            <Link 
              to="/category/men?filter=new" 
              onClick={onClose}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-white uppercase border-b border-white/60 pb-1 hover:border-white transition-colors"
            >
              Explore Collection <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
