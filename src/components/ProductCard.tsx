import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './BrandPrimitives';
import { Logo } from './Logo';

interface ProductCardProps {
  product: Product;
  surface?: 'dark' | 'cream';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, surface = 'dark' }) => {
  const { lang, t, navigate, wishlist, toggleWishlist, formatPrice } = useStore();
  const [hovered, setHovered] = useState(false);

  const isSaved = wishlist.includes(product.id);
  const tagLabel =
    product.tag === 'new'
      ? t.product.newTag
      : product.tag === 'limited'
      ? t.product.limitedTag
      : null;

  const isDark = surface === 'dark';

  return (
    <article
      className={`group flex flex-col transition-transform duration-300 hover:-translate-y-0.5 ${
        isDark ? 'text-white' : 'text-[#231F20]'
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Contentor da imagem com proporção uniforme 3:4 e transição de segunda foto no hover */}
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden border transition-colors duration-300 ${
          isDark
            ? 'bg-[#121111] border-[#B38B3E]/25 group-hover:border-[#B38B3E]'
            : 'bg-[#E9E2D2] border-[#231F20]/15 group-hover:border-[#B38B3E]'
        }`}
      >
        <a
          href={`#/produto/${product.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/produto/${product.slug}`);
          }}
          className="block w-full h-full focus-visible:outline-none"
          aria-label={product.name[lang]}
        >
          <SafeImage
            src={product.images.primary}
            alt={product.name[lang]}
            caption={product.images.caption[lang]}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              hovered && product.images.secondary ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {product.images.secondary && (
            <SafeImage
              src={product.images.secondary}
              alt={`${product.name[lang]} — detalhe`}
              caption={product.images.caption[lang]}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Gradiente discreto na base da imagem + logótipo oficial integrado na fotografia */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/35 to-transparent"
          />
          <div className="pointer-events-none absolute bottom-1.5 left-1.5 z-10">
            <Logo
              variant="horizontal"
              tone="light"
              className="text-[11px] sm:text-[12px]"
            />
          </div>
        </a>

        {/* Etiqueta em Cormorant Itálico dentro de filete dourado fino (zero pílulas) */}
        {tagLabel && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#0A0A0A]/85 border border-[#B38B3E] px-2.5 py-0.5 font-editorial italic font-medium text-xs text-[#F4EFE3] tracking-wide">
            {tagLabel}
          </span>
        )}

        {/* Botão de Favoritos funcional */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? t.product.removeFromWishlist : t.product.addToWishlist}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-[#0A0A0A]/75 border border-[#B38B3E]/40 hover:border-[#B38B3E] text-[#F4EFE3] transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isSaved ? 'fill-[#B38B3E] text-[#B38B3E]' : 'text-[#F4EFE3]'
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Metadados alinhados pela base */}
      <div className="pt-3.5 flex flex-col gap-1">
        <div
          className={`text-[11px] uppercase tracking-[0.12em] ${
            isDark ? 'text-[#9D9E9E]' : 'text-[#524C4A]'
          }`}
        >
          {product.collection[lang]}
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <a
            href={`#/produto/${product.slug}`}
            onClick={(e) => {
              e.preventDefault();
              navigate(`/produto/${product.slug}`);
            }}
            className="font-editorial font-semibold text-lg leading-snug hover:text-[#B38B3E] transition-colors"
          >
            {product.name[lang]}
          </a>
          <span className="font-sans-ui text-sm font-medium tabular-nums shrink-0">
            {formatPrice(product.priceEur)}
          </span>
        </div>
      </div>
    </article>
  );
};
