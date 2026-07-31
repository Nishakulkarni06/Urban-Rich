import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const WishlistPage = () => {
  const { wishlist, products } = useShop();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="py-12 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 border-b border-slate-100 pb-6 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Your Saved Favorites</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Wishlist ({wishlistedProducts.length})
            </h1>
          </div>
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 border border-slate-200 p-8 max-w-md mx-auto">
            <Heart className="w-12 h-12 text-slate-300 mx-auto mb-4 stroke-1" />
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">Your Wishlist is Empty</h3>
            <p className="text-xs text-slate-500 mb-6">Explore our curated collections and save items you love.</p>
            <Link
              to="/category/all"
              className="inline-block bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
