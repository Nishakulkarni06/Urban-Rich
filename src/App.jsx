import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';

// Pages
import { Home } from './pages/Home';
import { ProductList } from './pages/ProductList';
import { Men } from './pages/Men';
import { Kids } from './pages/Kids';
import { Boys } from './pages/Boys';
import { Girls } from './pages/Girls';
import { Materials } from './pages/Materials';
import { ProductDetails } from './pages/ProductDetails';
import { WishlistPage } from './pages/WishlistPage';

// Scroll to top wrapper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Toast notification component
const ToastNotification = () => {
  const { toast } = useShop();
  if (!toast) return null;
  return (
    <div className="fixed bottom-20 right-6 z-50 bg-slate-900 text-white text-xs font-bold uppercase tracking-widest px-6 py-3 shadow-2xl animate-bounce border border-slate-700">
      {toast}
    </div>
  );
};

export function AppContent() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-slate-900 selection:text-white">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/all" element={<ProductList />} />
          <Route path="/category/men" element={<Men />} />
          <Route path="/category/kids" element={<Kids />} />
          <Route path="/category/boys" element={<Boys />} />
          <Route path="/category/girls" element={<Girls />} />
          <Route path="/materials" element={<Materials />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/wishlist" element={<WishlistPage />} />
        </Routes>
      </main>
      <Footer />
      <MobileBottomNav />
      <QuickViewModal />
      <CartDrawer />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Router>
        <AppContent />
      </Router>
    </ShopProvider>
  );
}
