import React, { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/BrandPrimitives';
import { ProductCategory } from '../types';

interface ShopPageProps {
  initialCategory: string;
  onCategoryChange: (cat: string) => void;
  isCollectionsView?: boolean;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  initialCategory,
  onCategoryChange,
  isCollectionsView = false,
}) => {
  const { lang, t } = useStore();
  const [sizeFilter, setSizeFilter] = useState<string>('all');
  const [colorFilter, setColorFilter] = useState<string>('all');
  const [priceFilter, setPriceFilter] = useState<'all' | 'under150' | '150to500' | 'over500'>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'priceAsc' | 'priceDesc' | 'newest'>('featured');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  const categories: { id: 'all' | ProductCategory; label: string }[] = [
    { id: 'all', label: t.shop.allCategories },
    { id: 'casacos', label: t.shop.categoryLabels.casacos },
    { id: 't-shirts', label: t.shop.categoryLabels['t-shirts'] },
    { id: 'camisas', label: t.shop.categoryLabels.camisas },
    { id: 'acessorios', label: t.shop.categoryLabels.acessorios },
  ];

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', '80', '85', '90', '95', '100'];

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    PRODUCTS.forEach((p) => {
      p.colors.forEach((c) => map.set(c.id, c.name[lang]));
    });
    return Array.from(map.entries());
  }, [lang]);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (initialCategory !== 'all') {
      list = list.filter((p) => p.category === initialCategory);
    }
    if (sizeFilter !== 'all') {
      list = list.filter((p) => p.sizes.includes(sizeFilter));
    }
    if (colorFilter !== 'all') {
      list = list.filter((p) => p.colors.some((c) => c.id === colorFilter));
    }
    if (priceFilter === 'under150') {
      list = list.filter((p) => p.priceEur <= 150);
    } else if (priceFilter === '150to500') {
      list = list.filter((p) => p.priceEur > 150 && p.priceEur <= 500);
    } else if (priceFilter === 'over500') {
      list = list.filter((p) => p.priceEur > 500);
    }

    switch (sortBy) {
      case 'priceAsc':
        list.sort((a, b) => a.priceEur - b.priceEur);
        break;
      case 'priceDesc':
        list.sort((a, b) => b.priceEur - a.priceEur);
        break;
      case 'newest':
        list.sort((a, b) => (a.tag === 'new' ? -1 : b.tag === 'new' ? 1 : 0));
        break;
      default:
        break;
    }
    return list;
  }, [initialCategory, sizeFilter, colorFilter, priceFilter, sortBy]);

  const visible = filtered.slice(0, visibleCount);

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Cabeçalho */}
        <div className="border-b border-[#B38B3E]/35 pb-8 mb-8">
          <p className="font-editorial italic text-lg text-[#B38B3E]">
            {isCollectionsView
              ? lang === 'pt'
                ? 'Coleção I — Noite Branca & Alfaiataria Escura'
                : 'Collection I — White Night & Dark Tailoring'
              : 'ROCK & ELEGANCE'}
          </p>
          <h1 className="mt-1 font-rocker text-4xl sm:text-5xl text-white">
            {isCollectionsView ? t.nav.collections : t.shop.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#9D9E9E] max-w-xl">{t.shop.subtitle}</p>
        </div>

        {/* Barra de filtros e ordenação */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
          {/* Categorias */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Categorias">
            {categories.map((cat) => {
              const active = initialCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0F3D2E] border-[#B38B3E] text-white'
                      : 'bg-transparent border-[#B38B3E]/25 text-[#9D9E9E] hover:text-white hover:border-[#B38B3E]/60'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Tamanho, Cor e Ordenação */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              aria-label={t.shop.sizeFilter}
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
              className="bg-[#121111] border border-[#B38B3E]/35 text-[#F4EFE3] px-3 py-2 outline-none focus:border-[#B38B3E] cursor-pointer"
            >
              <option value="all">
                {t.shop.sizeFilter}: {t.shop.allSizes}
              </option>
              {allSizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              aria-label={t.shop.colorFilter}
              value={colorFilter}
              onChange={(e) => setColorFilter(e.target.value)}
              className="bg-[#121111] border border-[#B38B3E]/35 text-[#F4EFE3] px-3 py-2 outline-none focus:border-[#B38B3E] cursor-pointer"
            >
              <option value="all">
                {t.shop.colorFilter}: {t.shop.allColors}
              </option>
              {allColors.map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label={lang === 'pt' ? 'Filtrar por preço' : 'Filter by price'}
              value={priceFilter}
              onChange={(e) => {
                setPriceFilter(e.target.value as 'all' | 'under150' | '150to500' | 'over500');
                setVisibleCount(6);
              }}
              className="bg-[#121111] border border-[#B38B3E]/35 text-[#F4EFE3] px-3 py-2 outline-none focus:border-[#B38B3E] cursor-pointer"
            >
              <option value="all">
                {lang === 'pt' ? 'Preço: Todos' : 'Price: All'}
              </option>
              <option value="under150">
                {lang === 'pt' ? 'Até 150 €' : 'Up to €150'}
              </option>
              <option value="150to500">150 € – 500 €</option>
              <option value="over500">{lang === 'pt' ? 'Mais de 500 €' : '€500+'}</option>
            </select>

            <select
              aria-label={t.shop.sortLabel}
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'featured' | 'priceAsc' | 'priceDesc' | 'newest')
              }
              className="bg-[#121111] border border-[#B38B3E]/35 text-[#F4EFE3] px-3 py-2 outline-none focus:border-[#B38B3E] cursor-pointer"
            >
              <option value="featured">{t.shop.sortOptions.featured}</option>
              <option value="priceAsc">{t.shop.sortOptions.priceAsc}</option>
              <option value="priceDesc">{t.shop.sortOptions.priceDesc}</option>
              <option value="newest">{t.shop.sortOptions.newest}</option>
            </select>

            <span className="text-[#9D9E9E] tabular-nums ml-1">
              {filtered.length} {t.shop.resultsCount}
            </span>
          </div>
        </div>

        {/* Grelha de produtos */}
        {visible.length === 0 ? (
          <div className="py-20 text-center border border-[#B38B3E]/25 bg-[#121111]">
            <p className="font-editorial italic text-2xl text-[#F4EFE3] mb-4">{t.shop.empty}</p>
            <Button
              variant="secondary"
              onClick={() => {
                onCategoryChange('all');
                setSizeFilter('all');
                setColorFilter('all');
                setPriceFilter('all');
                setVisibleCount(6);
              }}
            >
              {t.shop.resetFilters}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} surface="dark" />
            ))}
          </div>
        )}

        {visible.length < filtered.length && (
          <div className="mt-14 text-center">
            <Button variant="secondary" onClick={() => setVisibleCount((c) => c + 6)}>
              {t.shop.loadMore}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
