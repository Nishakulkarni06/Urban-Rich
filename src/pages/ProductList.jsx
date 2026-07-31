import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Filters } from '../components/Filters';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const ProductList = ({ defaultCategory = 'All' }) => {
  const { products } = useShop();
  const [searchParams] = useSearchParams();

  const searchQueryParam = searchParams.get('search') || '';
  const filterParam = searchParams.get('filter') || '';
  const materialParam = searchParams.get('material') || '';

  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [selectedMaterial, setSelectedMaterial] = useState(materialParam ? materialParam.charAt(0).toUpperCase() + materialParam.slice(1) : 'All');
  const [selectedSize, setSelectedSize] = useState('All');
  const [maxPrice, setMaxPrice] = useState(8000);
  const [sortBy, setSortBy] = useState('popularity');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setSelectedSize('All');
    setMaxPrice(8000);
    setSortBy('popularity');
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search Query
    if (searchQueryParam) {
      const q = searchQueryParam.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) || 
        p.material.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    }

    // Special Filter Params (new, bestseller, sale)
    if (filterParam === 'new') result = result.filter(p => p.isNew);
    if (filterParam === 'bestseller') result = result.filter(p => p.isBestSeller);
    if (filterParam === 'sale') result = result.filter(p => p.discount);

    // Sidebar Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => 
        p.category.toLowerCase() === selectedCategory.toLowerCase() ||
        p.subCategory?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Material
    if (selectedMaterial !== 'All') {
      result = result.filter(p => p.material.toLowerCase() === selectedMaterial.toLowerCase());
    }

    // Size
    if (selectedSize !== 'All') {
      result = result.filter(p => p.sizes.includes(selectedSize));
    }

    // Price
    result = result.filter(p => p.price <= maxPrice);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (sortBy === 'popularity') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, searchQueryParam, filterParam, selectedCategory, selectedMaterial, selectedSize, maxPrice, sortBy]);

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-8 border-b border-slate-100 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              {searchQueryParam ? `Search Results for "${searchQueryParam}"` : 'Dominal Catalog'}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              {selectedCategory !== 'All' ? `${selectedCategory} Collection` : 'All Apparel'}
            </h1>
          </div>

          {/* Sort Selector & Mobile Filter Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden inline-flex items-center gap-2 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            <div className="flex items-center gap-2 border border-slate-200 px-3 py-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-500 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
              >
                <option value="popularity">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Desktop Filters */}
          <div className="hidden lg:block">
            <Filters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedMaterial={selectedMaterial}
              setSelectedMaterial={setSelectedMaterial}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              onReset={resetFilters}
            />
          </div>

          {/* Mobile Filters Drawer */}
          {isMobileFilterOpen && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
              <div className="bg-white p-6 max-w-sm mx-auto shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b pb-4">
                  <h3 className="font-serif text-lg font-bold">Filters</h3>
                  <button onClick={() => setIsMobileFilterOpen(false)} className="text-xs font-bold uppercase">Close</button>
                </div>
                <Filters
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  selectedMaterial={selectedMaterial}
                  setSelectedMaterial={setSelectedMaterial}
                  selectedSize={selectedSize}
                  setSelectedSize={setSelectedSize}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  onReset={resetFilters}
                />
              </div>
            </div>
          )}

          {/* Product Grid Area */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 border border-slate-200 p-8">
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">No Matching Apparel Found</h3>
                <p className="text-xs text-slate-500 mb-6">Try adjusting your filters or price range to find items.</p>
                <button
                  onClick={resetFilters}
                  className="bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-6 py-3"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                  Showing {filteredProducts.length} Products
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
