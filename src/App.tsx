/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { CookieBanner } from './components/CookieBanner';
import { DelayedNewsletterModal } from './components/NewsletterSection';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { BrandPage } from './pages/BrandPage';
import { LookbookPage } from './pages/LookbookPage';
import { ContactPage } from './pages/ContactPage';
import { AccountPage } from './pages/AccountPage';
import { LegalPage, NotFoundPage } from './pages/LegalPages';

const AppRouter: React.FC = () => {
  const { route, lang } = useStore();
  const [shopCategory, setShopCategory] = useState<string>('all');

  // Atualizar meta título dinâmico por página
  useEffect(() => {
    const base = 'LowVenom — Rock & Elegance';
    if (route === '/') document.title = base;
    else if (route === '/loja') document.title = `${lang === 'pt' ? 'Loja' : 'Shop'} | ${base}`;
    else if (route === '/colecoes')
      document.title = `${lang === 'pt' ? 'Coleções' : 'Collections'} | ${base}`;
    else if (route === '/a-marca')
      document.title = `${lang === 'pt' ? 'A Marca' : 'The House'} | ${base}`;
    else if (route === '/lookbook') document.title = `Lookbook | ${base}`;
    else if (route === '/contactos')
      document.title = `${lang === 'pt' ? 'Contactos' : 'Contact'} | ${base}`;
    else if (route === '/checkout') document.title = `Checkout | ${base}`;
    else if (route === '/conta')
      document.title = `${lang === 'pt' ? 'Conta' : 'Account'} | ${base}`;
  }, [route, lang]);

  const renderPage = () => {
    if (route === '/') {
      return <HomePage onSelectCategory={(cat) => setShopCategory(cat)} />;
    }
    if (route === '/loja') {
      return (
        <ShopPage
          initialCategory={shopCategory}
          onCategoryChange={(cat) => setShopCategory(cat)}
        />
      );
    }
    if (route === '/colecoes') {
      return (
        <ShopPage
          initialCategory={shopCategory}
          onCategoryChange={(cat) => setShopCategory(cat)}
          isCollectionsView
        />
      );
    }
    if (route.startsWith('/produto/')) {
      const slug = route.replace('/produto/', '');
      return <ProductDetailPage slug={slug} />;
    }
    if (route === '/a-marca') return <BrandPage />;
    if (route === '/lookbook') return <LookbookPage />;
    if (route === '/contactos') return <ContactPage />;
    if (route === '/conta') return <AccountPage />;
    if (route === '/checkout') return <CheckoutPage />;
    if (route === '/legal/termos') return <LegalPage doc="termos" />;
    if (route === '/legal/privacidade') return <LegalPage doc="privacidade" />;
    if (route === '/legal/cookies') return <LegalPage doc="cookies" />;
    if (route === '/legal/envios') return <LegalPage doc="envios" />;
    if (route === '/legal/ral') return <LegalPage doc="ral" />;
    return <NotFoundPage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 bg-[#0F3D2E] text-white px-4 py-2 border border-[#B38B3E]"
      >
        {lang === 'pt' ? 'Saltar para o conteúdo' : 'Skip to content'}
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer />

      <CartDrawer />
      <SearchModal />
      <CookieBanner />
      <DelayedNewsletterModal />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AppRouter />
      </StoreProvider>
    </MotionConfig>
  );
}
