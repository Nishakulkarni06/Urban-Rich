import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('dominal_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('dominal_wishlist');
    return saved ? JSON.parse(saved) : ['m-1', 'k-g1'];
  });

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState(null);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('dominal_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('dominal_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Cart Functions
  const addToCart = (product, size = 'M', color = null, quantity = 1) => {
    const selectedColor = color || (product.colors && product.colors[0] ? product.colors[0].name : 'Default');
    const itemKey = `${product.id}-${size}-${selectedColor}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.itemKey === itemKey);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, {
          ...product,
          itemKey,
          selectedSize: size,
          selectedColor,
          quantity
        }];
      }
    });

    showToast(`Added "${product.name}" to your bag.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemKey) => {
    setCart(prevCart => prevCart.filter(item => item.itemKey !== itemKey));
    showToast('Item removed from cart.');
  };

  const updateCartQuantity = (itemKey, delta) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.itemKey === itemKey) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  // Wishlist Functions
  const toggleWishlist = (productId) => {
    let message = '';
    setWishlist(prev => {
      if (prev.includes(productId)) {
        message = 'Removed from Wishlist';
        return prev.filter(id => id !== productId);
      } else {
        message = 'Saved to Wishlist';
        return [...prev, productId];
      }
    });
    showToast(message);
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  // Totals
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShopContext.Provider value={{
      products: PRODUCTS,
      cart,
      wishlist,
      cartTotal,
      cartCount,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      toggleWishlist,
      isWishlisted,
      quickViewProduct,
      setQuickViewProduct,
      isCartOpen,
      setIsCartOpen,
      isSearchOpen,
      setIsSearchOpen,
      searchQuery,
      setSearchQuery,
      toast
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
