import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export const QuickViewModal = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } = useShop();
  
  if (!quickViewProduct) return null;

  const [selectedSize, setSelectedSize] = useState(quickViewProduct.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(quickViewProduct.colors[0]?.name || 'Default');
  const [activeImage, setActiveImage] = useState(quickViewProduct.images[0]);
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isWishlisted(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, selectedSize, selectedColor, quantity);
    setQuickViewProduct(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 bg-white/80 rounded-full hover:bg-black hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Section */}
        <div className="w-full md:w-1/2 bg-slate-100 p-6 flex flex-col justify-between">
          <div className="aspect-[3/4] w-full overflow-hidden mb-4 bg-white">
            <img 
              src={activeImage} 
              alt={quickViewProduct.name} 
              className="w-full h-full object-cover"
            />
          </div>
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 border-2 overflow-hidden ${
                    activeImage === img ? 'border-slate-900' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Options Section */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 uppercase font-bold tracking-widest">
              <span>{quickViewProduct.category} • {quickViewProduct.material}</span>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span className="text-slate-800 font-bold">{quickViewProduct.rating}</span>
              </div>
            </div>

            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-2">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-2xl font-extrabold text-slate-900">
                ₹{quickViewProduct.price.toLocaleString('en-IN')}
              </span>
              {quickViewProduct.originalPrice && (
                <span className="text-sm text-slate-400 line-through">
                  ₹{quickViewProduct.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-6">
              {quickViewProduct.description}
            </p>

            {/* Colors */}
            {quickViewProduct.colors && (
              <div className="mb-6">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                  Color: {selectedColor}
                </span>
                <div className="flex gap-2">
                  {quickViewProduct.colors.map(color => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-7 h-7 rounded-full border-2 p-0.5 transition-all ${
                        selectedColor === color.name ? 'border-slate-900 scale-110' : 'border-transparent'
                      }`}
                      title={color.name}
                    >
                      <span 
                        className="block w-full h-full rounded-full border border-slate-300"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {quickViewProduct.sizes && (
              <div className="mb-6">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                  Select Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs font-bold border transition-all ${
                        selectedSize === size
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                Quantity
              </span>
              <div className="inline-flex items-center border border-slate-200">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm font-bold text-slate-600 hover:bg-slate-100"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm font-bold text-slate-600 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest py-3.5 flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(quickViewProduct.id)}
                className={`p-3.5 border border-slate-200 transition-colors ${
                  wishlisted ? 'bg-rose-600 text-white border-rose-600' : 'hover:bg-slate-100 text-slate-900'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.id}`}
              onClick={() => setQuickViewProduct(null)}
              className="block text-center text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors"
            >
              View Full Product Details →
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};
