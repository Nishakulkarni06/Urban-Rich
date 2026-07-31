import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Star, Heart, ShoppingBag, Truck, RefreshCw, ShieldCheck, ChevronRight, Sparkles } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';

export const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isWishlisted } = useShop();

  const product = products.find(p => p.id === id) || products[0];

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  const wishlisted = isWishlisted(product.id);

  // Zoom logic
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    alert("Proceeding to checkout with " + product.name);
  };

  // Related products
  const relatedProducts = products.filter(
    p => p.id !== product.id && (p.category === product.category || p.material === product.material)
  ).slice(0, 4);

  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest mb-8">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to={`/category/${product.category.toLowerCase()}`} className="hover:text-slate-900">{product.category}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-900 font-bold line-clamp-1">{product.name}</span>
        </nav>

        {/* Product Details Section Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Left: Gallery & Zoom */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
            
            {/* Thumbnails */}
            <div className="order-2 md:order-1 flex md:flex-col gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-16 h-20 overflow-hidden border-2 transition-all ${
                    activeImage === img ? 'border-slate-900 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Interactive Zoom Image */}
            <div 
              className="order-1 md:order-2 flex-1 relative aspect-[3/4] bg-slate-100 overflow-hidden cursor-crosshair group"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              
              {/* Zoom Overlay Lens */}
              {isZoomed && (
                <div 
                  className="absolute inset-0 pointer-events-none bg-no-repeat z-20"
                  style={{
                    backgroundImage: `url(${activeImage})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: '220%'
                  }}
                />
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {product.discount && (
                  <span className="bg-rose-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1">
                    {product.discount}
                  </span>
                )}
                {product.material && (
                  <span className="bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                    {product.material}
                  </span>
                )}
              </div>
            </div>

          </div>

          {/* Right: Product Info & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              {/* Rating & Review */}
              <div className="flex items-center gap-2 text-xs mb-2">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-slate-200'}`} />
                  ))}
                </div>
                <span className="font-bold text-slate-900">{product.rating}</span>
                <span className="text-slate-400">({product.reviewsCount} verified reviews)</span>
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-3xl font-extrabold text-slate-900">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed mb-6 font-light border-y border-slate-100 py-4">
                {product.description}
              </p>

              {/* Color Variants */}
              {product.colors && (
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    <span>Color: <span className="text-slate-500 font-normal">{selectedColor}</span></span>
                  </div>
                  <div className="flex gap-3">
                    {product.colors.map(col => (
                      <button
                        key={col.name}
                        onClick={() => setSelectedColor(col.name)}
                        className={`w-8 h-8 rounded-full border-2 p-0.5 transition-all ${
                          selectedColor === col.name ? 'border-slate-900 scale-110' : 'border-transparent opacity-80'
                        }`}
                        title={col.name}
                      >
                        <span className="block w-full h-full rounded-full border border-slate-300" style={{ backgroundColor: col.hex }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && (
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                    <span>Select Size</span>
                    <button className="text-[10px] text-slate-500 underline hover:text-slate-900">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map(sz => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`px-4 py-2 text-xs font-bold border transition-all ${
                          selectedSize === sz
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">Quantity</span>
                <div className="inline-flex items-center border border-slate-300">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3.5 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-100">-</button>
                  <span className="px-4 text-xs font-bold text-slate-900">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="px-3.5 py-1.5 text-sm font-bold text-slate-600 hover:bg-slate-100">+</button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <div className="flex gap-4">
                  <button
                    onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest py-4 flex items-center justify-center gap-2 shadow-lg transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add to Cart
                  </button>

                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-4 border border-slate-300 transition-colors ${
                      wishlisted ? 'bg-rose-600 text-white border-rose-600' : 'hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-900 text-xs font-bold uppercase tracking-widest py-4 transition-colors"
                >
                  Buy Now
                </button>
              </div>

            </div>

            {/* Fabric & Care Accordion Summary */}
            <div className="pt-6 border-t border-slate-100 space-y-3 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="font-bold text-slate-900 uppercase">Fabric Specs:</span> {product.fabricInfo}
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-slate-400" />
                <span className="font-bold text-slate-900 uppercase">Care Instructions:</span> {product.careInstructions}
              </div>
            </div>

          </div>

        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-slate-200">
            <div className="mb-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Complete The Ensemble</span>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mt-1">Related Products</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
