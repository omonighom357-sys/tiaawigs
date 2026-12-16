/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { CartDrawer } from './components/CartDrawer';
import { EntranceCurtain } from './components/EntranceCurtain';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { OrderPage } from './pages/OrderPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const StoreShell: React.FC = () => {
  const { route, showEntrance, dismissEntrance, toastMessage } = useStore();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F6] text-[#1D181A]">
      <EntranceCurtain visible={showEntrance} onComplete={dismissEntrance} />

      <Navbar />

      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'shop' && <ShopPage />}
        {route === 'product' && <ProductDetailPage />}
        {route === 'accessories' && <AccessoriesPage />}
        {route === 'about' && <AboutPage />}
        {route === 'order' && <OrderPage />}
        {route === 'contact' && <ContactPage />}
      </main>

      <Footer />
      <CartDrawer />

      {/* Subtle Bottom Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-full bg-[#141112] px-5 py-2.5 text-xs font-medium text-[#FAF8F6] shadow-xl border border-[#D8B68B]/30 animate-reveal-up"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StoreShell />
    </StoreProvider>
  );
}
