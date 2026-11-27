import React, { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    t,
    route,
    navigate,
    cartCount,
    setCartOpen,
    wishlist,
    setSearchOpen,
  } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = route === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fechar menu mobile ao navegar
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route]);

  // Bloquear scroll do body quando o menu mobile está aberto
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: { label: string; path: string }[] = [
    { label: t.nav.collections, path: '/colecoes' },
    { label: t.nav.shop, path: '/loja' },
    { label: t.nav.brand, path: '/a-marca' },
    { label: t.nav.lookbook, path: '/lookbook' },
    { label: t.nav.contact, path: '/contactos' },
  ];

  const solidBg = !isHome || scrolled || mobileMenuOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          solidBg
            ? 'bg-[#0A0A0A]/95 backdrop-blur-sm border-b border-[#B38B3E]/40'
            : 'bg-gradient-to-b from-[#0A0A0A]/80 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zona 1: Logótipo horizontal completo (nunca apenas símbolo no cabeçalho) */}
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B38B3E]"
            aria-label="LowVenom — Página inicial"
          >
            <Logo
              variant="horizontal"
              tone="light"
              className="text-[13px] sm:text-[15px]"
            />
          </a>

          {/* Zona 2: Menu principal em linha única (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-[13px] tracking-[0.1em] uppercase font-sans-ui"
          >
            {navItems.map((item) => {
              const active = route === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active ? 'text-[#F4EFE3]' : 'text-[#9D9E9E] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1px] bg-[#B38B3E] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zona 3: Ações utilitárias + Idioma PT/EN */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className="p-2 text-[#F4EFE3] hover:text-[#B38B3E] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <a
              href="#/conta"
              onClick={(e) => {
                e.preventDefault();
                navigate('/conta');
              }}
              aria-label={t.nav.account}
              className="hidden sm:inline-flex p-2 text-[#F4EFE3] hover:text-[#B38B3E] transition-colors"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </a>

            <a
              href="#/conta"
              onClick={(e) => {
                e.preventDefault();
                navigate('/conta');
              }}
              aria-label={`${t.nav.wishlist} (${wishlist.length})`}
              className="hidden sm:inline-flex relative p-2 text-[#F4EFE3] hover:text-[#B38B3E] transition-colors"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 text-[10px] tabular-nums leading-none text-[#B38B3E] font-medium">
                  {wishlist.length}
                </span>
              )}
            </a>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`${t.nav.cart} (${cartCount})`}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[#F4EFE3] hover:text-[#B38B3E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="text-xs font-medium tabular-nums">({cartCount})</span>
            </button>

            {/* Seletor PT / EN */}
            <div
              className="hidden sm:flex items-center border-l border-[#B38B3E]/30 pl-3 ml-1 text-xs tracking-[0.08em]"
              role="group"
              aria-label="Idioma / Language"
            >
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`px-1 py-0.5 cursor-pointer transition-colors ${
                  lang === 'pt' ? 'text-[#F4EFE3] font-semibold' : 'text-[#9D9E9E] hover:text-white'
                }`}
              >
                PT
              </button>
              <span className="text-[#B38B3E]/60 mx-0.5" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1 py-0.5 cursor-pointer transition-colors ${
                  lang === 'en' ? 'text-[#F4EFE3] font-semibold' : 'text-[#9D9E9E] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Menu mobile toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 text-[#F4EFE3] hover:text-[#B38B3E] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Menu Mobile em ecrã inteiro com marca de água do símbolo */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[#0A0A0A] pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          {/* Marca de água discreta do símbolo (opacidade ~8%) */}
          <div className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.08]">
            <Logo variant="symbol" isWatermark className="w-72 h-80" />
          </div>

          <nav className="relative z-10 flex flex-col gap-5 mt-4">
            {navItems.map((item) => (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
                className="font-rocker text-3xl text-[#F4EFE3] hover:text-[#B38B3E] transition-colors py-1 border-b border-[#B38B3E]/20"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/conta"
              onClick={(e) => {
                e.preventDefault();
                navigate('/conta');
              }}
              className="font-editorial italic text-2xl text-[#9D9E9E] hover:text-[#F4EFE3] py-1"
            >
              {t.nav.account} &amp; {t.nav.wishlist} ({wishlist.length})
            </a>
          </nav>

          <div className="relative z-10 flex items-center justify-between pt-6 border-t border-[#B38B3E]/30">
            <div className="flex items-center gap-3 text-sm">
              <button
                type="button"
                onClick={() => setLang('pt')}
                className={`px-2 py-1 border cursor-pointer ${
                  lang === 'pt'
                    ? 'border-[#B38B3E] text-[#F4EFE3]'
                    : 'border-transparent text-[#9D9E9E]'
                }`}
              >
                Português
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 border cursor-pointer ${
                  lang === 'en'
                    ? 'border-[#B38B3E] text-[#F4EFE3]'
                    : 'border-transparent text-[#9D9E9E]'
                }`}
              >
                English
              </button>
            </div>
            <span className="font-editorial italic text-sm text-[#9D9E9E]">geral@lowvenom.pt</span>
          </div>
        </div>
      )}
    </>
  );
};
