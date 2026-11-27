import React, { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { SafeImage } from './BrandPrimitives';

export const SearchModal: React.FC = () => {
  const { lang, t, searchOpen, setSearchOpen, navigate, formatPrice } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  if (!searchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name[lang].toLowerCase().includes(trimmed) ||
          p.collection[lang].toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.description[lang].toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex flex-col pt-20 px-4 sm:px-8"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.search}
    >
      <div className="max-w-3xl w-full mx-auto">
        <div className="flex items-center gap-3 border-b border-[#B38B3E] pb-3">
          <Search className="w-5 h-5 text-[#B38B3E]" strokeWidth={1.6} />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'pt'
                ? 'Procurar casacos, t-shirts, acessórios...'
                : 'Search jackets, tees, accessories...'
            }
            className="flex-1 bg-transparent text-lg sm:text-xl text-white placeholder:text-[#9D9E9E] outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={t.nav.close}
            className="p-2 text-[#9D9E9E] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[65vh] overflow-y-auto pb-8">
          {matches.length === 0 ? (
            <p className="text-sm text-[#9D9E9E] col-span-full py-6">{t.shop.empty}</p>
          ) : (
            matches.map((p) => (
              <a
                key={p.id}
                href={`#/produto/${p.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                  navigate(`/produto/${p.slug}`);
                }}
                className="flex items-center gap-4 p-3 bg-[#121111] border border-[#B38B3E]/25 hover:border-[#B38B3E] transition-colors"
              >
                <div className="w-16 h-20 shrink-0 overflow-hidden bg-[#0A0A0A]">
                  <SafeImage
                    src={p.images.primary}
                    alt={p.name[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.1em] text-[#9D9E9E]">
                    {p.collection[lang]}
                  </p>
                  <p className="font-editorial font-semibold text-base text-[#F4EFE3] truncate">
                    {p.name[lang]}
                  </p>
                  <p className="text-xs tabular-nums text-[#B38B3E] mt-1">
                    {formatPrice(p.priceEur)}
                  </p>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
