import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, ShieldCheck, RefreshCw, Truck, CreditCard } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pb-20 lg:pb-12 pt-16">
      
      {/* Brand Value Pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-slate-900 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <Truck className="w-6 h-6 text-white stroke-1" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Express Delivery</h4>
            <p className="text-[11px] text-slate-500">Free shipping on orders above ₹3,000</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3">
          <RefreshCw className="w-6 h-6 text-white stroke-1" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hassle-Free Returns</h4>
            <p className="text-[11px] text-slate-500">15-day complimentary exchange</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3">
          <ShieldCheck className="w-6 h-6 text-white stroke-1" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Authentic Fabrics</h4>
            <p className="text-[11px] text-slate-500">100% Organic European Flax & Khadi</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-3">
          <CreditCard className="w-6 h-6 text-white stroke-1" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Encrypted Payments</h4>
            <p className="text-[11px] text-slate-500">Bank-level 256-bit security</p>
          </div>
        </div>
      </div>

      {/* Main 6 Columns Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
        
        {/* Col 1: Shop */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Shop</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/category/men" className="hover:text-white transition-colors">Men Collection</Link></li>
            <li><Link to="/category/kids" className="hover:text-white transition-colors">Kids Wear</Link></li>
            <li><Link to="/category/all?filter=new" className="hover:text-white transition-colors">New Drops</Link></li>
            <li><Link to="/category/all?filter=bestseller" className="hover:text-white transition-colors">Best Sellers</Link></li>
            <li><Link to="/category/all?filter=sale" className="hover:text-white transition-colors">Seasonal Sale</Link></li>
          </ul>
        </div>

        {/* Col 2: Categories */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Categories</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/category/men?sub=Shirts" className="hover:text-white transition-colors">Shirts</Link></li>
            <li><Link to="/category/men?sub=Trousers" className="hover:text-white transition-colors">Trousers & Chinos</Link></li>
            <li><Link to="/category/boys" className="hover:text-white transition-colors">Boys Ethnic</Link></li>
            <li><Link to="/category/girls" className="hover:text-white transition-colors">Girls Dresses</Link></li>
            <li><Link to="/category/men?sub=Jackets" className="hover:text-white transition-colors">Outerwear</Link></li>
          </ul>
        </div>

        {/* Col 3: Materials */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Materials</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/materials?material=linen" className="hover:text-white transition-colors">European Linen</Link></li>
            <li><Link to="/materials?material=cotton" className="hover:text-white transition-colors">Pima Cotton</Link></li>
            <li><Link to="/materials?material=khadi" className="hover:text-white transition-colors">Artisanal Khadi</Link></li>
            <li><Link to="/materials?material=rayon" className="hover:text-white transition-colors">Filament Rayon</Link></li>
            <li><Link to="/materials?material=denim" className="hover:text-white transition-colors">Selvedge Denim</Link></li>
          </ul>
        </div>

        {/* Col 4: Company */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Company</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/materials" className="hover:text-white transition-colors">Our Heritage</Link></li>
            <li><Link to="/materials" className="hover:text-white transition-colors">Sustainability</Link></li>
            <li><Link to="/materials" className="hover:text-white transition-colors">Artisan Guild</Link></li>
            <li><Link to="/materials" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/materials" className="hover:text-white transition-colors">Press</Link></li>
          </ul>
        </div>

        {/* Col 5: Support */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Support</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-white transition-colors">Order Tracking</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Size Guide</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Fabric Care</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Contact Concierge</Link></li>
          </ul>
        </div>

        {/* Col 6: Social Media */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white">Follow Us</h4>
          <div className="flex gap-4 pt-1">
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[10px] text-slate-500 pt-2">
            Dominal Concierge: <br />
            support@dominalapparel.com
          </p>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
        <p>© 2026 DOMINAL APPAREL PVT. LTD. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6 uppercase tracking-wider text-[10px]">
          <a href="#" className="hover:text-slate-300">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300">Terms of Service</a>
          <a href="#" className="hover:text-slate-300">Accessibility</a>
        </div>
      </div>

    </footer>
  );
};
