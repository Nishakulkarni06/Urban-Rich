import React from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';

export const Filters = ({ 
  selectedCategory, 
  setSelectedCategory,
  selectedMaterial, 
  setSelectedMaterial,
  selectedSize, 
  setSelectedSize,
  maxPrice, 
  setMaxPrice,
  onReset 
}) => {

  const materialsList = ['All', 'Linen', 'Cotton', 'Khadi', 'Rayon', 'Denim'];
  const categoriesList = ['All', 'Men', 'Kids', 'Boys', 'Girls'];
  const sizesList = ['All', 'S', 'M', 'L', 'XL', 'XXL', '2-3Y', '4-5Y', '6-7Y'];

  return (
    <aside className="w-full lg:w-64 space-y-8 bg-white p-6 border border-slate-200">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-900" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">Filters</h3>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-slate-900 transition-colors"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Category</h4>
        <div className="space-y-1.5">
          {categoriesList.map(cat => (
            <label key={cat} className="flex items-center justify-between text-xs text-slate-600 hover:text-slate-900 cursor-pointer py-1">
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                  className="accent-slate-900"
                />
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Material Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Fabric Material</h4>
        <div className="space-y-1.5">
          {materialsList.map(mat => (
            <label key={mat} className="flex items-center justify-between text-xs text-slate-600 hover:text-slate-900 cursor-pointer py-1">
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="material"
                  checked={selectedMaterial === mat}
                  onChange={() => setSelectedMaterial(mat)}
                  className="accent-slate-900"
                />
                {mat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Size</h4>
        <div className="flex flex-wrap gap-2">
          {sizesList.map(sz => (
            <button
              key={sz}
              onClick={() => setSelectedSize(sz)}
              className={`px-3 py-1 text-xs font-bold border transition-colors ${
                selectedSize === sz
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3 pt-4 border-t border-slate-100">
        <div className="flex justify-between items-center text-xs font-bold text-slate-900">
          <span className="uppercase tracking-wider">Max Price</span>
          <span>₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="1000"
          max="8000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-slate-900 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>₹1,000</span>
          <span>₹8,000</span>
        </div>
      </div>

    </aside>
  );
};
