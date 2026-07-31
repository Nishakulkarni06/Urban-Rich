import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Link } from 'react-router-dom';

export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, cartTotal, removeFromCart, updateCartQuantity } = useShop();
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 3000;
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = freeShippingThreshold - cartTotal;

  const finalTotal = discountApplied ? cartTotal * 0.9 : cartTotal;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'DOMINAL10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid Promo Code. Try DOMINAL10');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              <h2 className="font-serif text-xl font-bold text-slate-900">Your Shopping Bag</h2>
              <span className="text-xs font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                {cart.length}
              </span>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          <div className="bg-slate-50 p-4 border-b border-slate-100">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-700 mb-2">
              <Truck className="w-4 h-4 text-slate-900" />
              {remainingForFreeShipping > 0 ? (
                <span>Add <strong>₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for Free Shipping</span>
              ) : (
                <span className="font-bold text-emerald-700">Congratulations! You unlocked Free Shipping!</span>
              )}
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-slate-900 h-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cart.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-4 stroke-1" />
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-600 mb-2">Your Bag is Empty</p>
                <p className="text-xs">Explore our latest collections and find your style.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-6 inline-block bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-6 py-3"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.itemKey} className="flex gap-4 border-b border-slate-100 pb-6">
                  <div className="w-20 h-24 bg-slate-100 flex-shrink-0 overflow-hidden">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{item.name}</h4>
                        <button 
                          onClick={() => removeFromCart(item.itemKey)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Size: <span className="font-semibold text-slate-800">{item.selectedSize}</span> | Color: <span className="font-semibold text-slate-800">{item.selectedColor}</span>
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      <div className="inline-flex items-center border border-slate-200">
                        <button 
                          onClick={() => updateCartQuantity(item.itemKey, -1)}
                          className="px-2.5 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateCartQuantity(item.itemKey, 1)}
                          className="px-2.5 py-0.5 text-xs font-bold text-slate-600 hover:bg-slate-100"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-xs font-extrabold text-slate-900">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-slate-100 bg-white space-y-4">
              
              {/* Promo code form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (Try DOMINAL10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:border-slate-900 uppercase"
                />
                <button 
                  type="submit"
                  className="bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold px-4 uppercase"
                >
                  Apply
                </button>
              </form>

              {discountApplied && (
                <p className="text-[11px] font-bold text-emerald-600">✓ 10% Special Discount Applied!</p>
              )}

              {/* Subtotal */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Estimated Shipping</span>
                  <span>{remainingForFreeShipping <= 0 ? 'FREE' : '₹199'}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                  <span>Total</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => alert("Order Placed Successfully! (Demo UI Only)")}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-widest py-4 flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-600" />
                <span>100% Secure Checkout Guaranteed</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
