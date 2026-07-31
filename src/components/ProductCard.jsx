import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ProductCard = ({ product }) => {
  const { toggleWishlist, isWishlisted, setQuickViewProduct, addToCart } = useShop();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group relative bg-white flex flex-col h-full transition-all duration-300">
      
      {/* Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 mb-4">
        
        {/* Badges (Material, Discount, New) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
          {product.isNew && (
            <span className="bg-slate-900 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1">
              New
            </span>
          )}
          {product.discount && (
            <span className="bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5">
              {product.discount}
            </span>
          )}
          {product.material && (
            <span className="bg-white/90 backdrop-blur-md text-slate-900 border border-slate-200 text-[9px] font-bold uppercase tracking-widest px-2 py-0.5">
              {product.material}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full transition-all duration-200 ${
            wishlisted 
              ? 'bg-rose-600 text-white shadow-md' 
              : 'bg-white/90 backdrop-blur-md text-slate-800 hover:bg-slate-900 hover:text-white'
          }`}
          aria-label="Wishlist product"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Product Image Link */}
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Quick View & Add to Cart Overlay Actions */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex gap-2 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 bg-white/90 backdrop-blur-md text-slate-900 hover:bg-slate-900 hover:text-white text-[11px] font-bold uppercase tracking-wider py-2.5 px-3 flex items-center justify-center gap-1.5 transition-colors shadow-sm"
          >
            <Eye className="w-3.5 h-3.5" /> Quick View
          </button>
          <button
            onClick={() => addToCart(product)}
            className="bg-slate-900 text-white hover:bg-slate-800 text-[11px] font-bold uppercase tracking-wider py-2.5 px-3 flex items-center justify-center transition-colors shadow-sm"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1">
        
        {/* Rating & Review Count */}
        <div className="flex items-center gap-1 text-slate-400 text-xs mb-1">
          <div className="flex text-amber-500">
            <Star className="w-3 h-3 fill-current" />
          </div>
          <span className="font-semibold text-slate-800 text-[11px]">{product.rating}</span>
          <span className="text-[10px] text-slate-400">({product.reviewsCount})</span>
        </div>

        {/* Title */}
        <Link 
          to={`/product/${product.id}`}
          className="font-medium text-sm text-slate-900 hover:text-slate-600 line-clamp-1 mb-1 transition-colors"
        >
          {product.name}
        </Link>

        {/* Price & Original Price */}
        <div className="mt-auto flex items-center gap-2 pt-1">
          <span className="text-base font-bold text-slate-900">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

      </div>

    </div>
  );
};
