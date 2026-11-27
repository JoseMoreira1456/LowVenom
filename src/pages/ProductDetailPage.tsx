import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Heart,
  Ruler,
  X,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { Button, GoldFrame, SafeImage } from '../components/BrandPrimitives';
import { ProductCard } from '../components/ProductCard';
import { trackEvent } from '../utils/analytics';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { lang, t, navigate, cart, addToCart, wishlist, toggleWishlist, formatPrice } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.id || 'obsidian');
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.find((s) => (product.stock[s] ?? 0) > 0) || product.sizes[0]
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'materials' | 'shipping' | null>('materials');
  const [justAdded, setJustAdded] = useState(false);

  // Resetar seleções quando muda de produto e disparar view_item
  useEffect(() => {
    setSelectedImage(0);
    setSelectedColor(product.colors[0]?.id || 'obsidian');
    setSelectedSize(product.sizes.find((s) => (product.stock[s] ?? 0) > 0) || product.sizes[0]);
    trackEvent('view_item', {
      sku: product.sku,
      name: product.name.pt,
      price: product.priceEur,
    });
  }, [product]);

  const stockCount = product.stock[selectedSize] ?? 0;
  const inCartQty =
    cart.find(
      (i) => i.productId === product.id && i.size === selectedSize && i.colorId === selectedColor
    )?.quantity ?? 0;
  const canAddMore = stockCount > inCartQty;
  const isSaved = wishlist.includes(product.id);
  const related = PRODUCTS.filter((p) => product.relatedIds.includes(p.id));

  const handleAdd = () => {
    if (!canAddMore) return;
    addToCart(product.id, selectedSize, selectedColor, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  // Dados estruturados Schema.org Product
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name[lang],
    sku: product.sku,
    description: product.description[lang],
    brand: { '@type': 'Brand', name: 'LowVenom' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: product.priceEur,
      availability:
        stockCount > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-24 sm:pt-28 pb-24 px-4 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
      />

      <div className="max-w-[1440px] mx-auto">
        <button
          type="button"
          onClick={() => navigate('/loja')}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[#9D9E9E] hover:text-[#F4EFE3] mb-8 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.product.backToShop}
        </button>

        {/* Módulo principal em 2 colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Galeria com Zoom */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[3/4] w-full bg-[#121111] border border-[#B38B3E]/30 overflow-hidden group">
              <SafeImage
                src={product.images.gallery[selectedImage] || product.images.primary}
                alt={product.name[lang]}
                caption={product.images.caption[lang]}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Ampliar imagem"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 bg-[#0A0A0A]/85 border border-[#B38B3E]/60 text-xs text-[#F4EFE3] hover:border-[#B38B3E] cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                Zoom
              </button>
            </div>

            {product.images.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-[3/4] border overflow-hidden cursor-pointer transition-colors ${
                      selectedImage === idx
                        ? 'border-[#B38B3E]'
                        : 'border-[#B38B3E]/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={img}
                      alt={`${product.name[lang]} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Módulo de compra contíguo e sticky */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="font-editorial italic text-lg text-[#B38B3E]">
              {product.collection[lang]}
            </p>
            <h1 className="mt-1 font-editorial font-semibold text-3xl sm:text-4xl text-white">
              {product.name[lang]}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl font-medium tabular-nums text-[#F4EFE3]">
                {formatPrice(product.priceEur)}
              </span>
              <span className="text-xs text-[#9D9E9E]">
                {t.product.vatIncluded} · [PREÇO PLACEHOLDER]
              </span>
            </div>

            <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#9D9E9E]">
              {t.product.sku}: {product.sku}
            </p>

            <p className="mt-6 text-sm sm:text-base text-[#F4EFE3]/90 leading-relaxed">
              {product.description[lang]}
            </p>

            {/* Seleção de Cor */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.1em] text-[#9D9E9E] mb-3">
                <span>
                  {t.product.color}:{' '}
                  <strong className="text-[#F4EFE3] font-medium">
                    {product.colors.find((c) => c.id === selectedColor)?.name[lang]}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedColor(c.id)}
                    aria-label={c.name[lang]}
                    className={`w-8 h-8 border p-0.5 cursor-pointer transition-colors ${
                      selectedColor === c.id ? 'border-[#B38B3E]' : 'border-[#9D9E9E]/30'
                    }`}
                  >
                    <span className="block w-full h-full" style={{ backgroundColor: c.hex }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Seleção de Tamanho */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.1em] mb-3">
                <span className="text-[#9D9E9E]">{t.product.selectSize}</span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#F4EFE3] hover:text-[#B38B3E] underline underline-offset-4 decoration-[#B38B3E]/50 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  {t.product.sizeGuide}
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => {
                  const qty = product.stock[size] ?? 0;
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0F3D2E] border-[#B38B3E] text-white'
                          : qty === 0
                          ? 'border-[#231F20] text-[#9D9E9E]/50 line-through'
                          : 'border-[#B38B3E]/30 text-[#F4EFE3] hover:border-[#B38B3E]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Estado de stock com texto explícito (nunca apenas por cor) */}
              <p className="mt-3 text-xs text-[#9D9E9E] flex items-center gap-2">
                <span
                  className="inline-block w-1.5 h-1.5 bg-[#B38B3E]"
                  aria-hidden="true"
                />
                {stockCount === 0
                  ? t.product.outOfStock
                  : stockCount <= 2
                  ? `${t.product.lowStock} (${stockCount})`
                  : t.product.inStock}
              </p>
            </div>

            {/* CTAs principais */}
            <div className="mt-8 flex gap-3">
              <Button
                variant="primary"
                size="lg"
                disabled={!canAddMore}
                onClick={handleAdd}
                className="flex-1"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    {t.product.added}
                  </>
                ) : !canAddMore && stockCount > 0 ? (
                  lang === 'pt' ? 'Máximo no saco' : 'Maximum in bag'
                ) : (
                  t.product.addToCart
                )}
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isSaved ? t.product.removeFromWishlist : t.product.addToWishlist}
                className="px-4 border border-[#B38B3E]/50 hover:border-[#B38B3E] text-[#F4EFE3] flex items-center justify-center cursor-pointer transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${isSaved ? 'fill-[#B38B3E] text-[#B38B3E]' : ''}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>

            {/* Accordion: Materiais & Envios */}
            <div className="mt-10 border-t border-[#B38B3E]/30 divide-y divide-[#B38B3E]/30">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((v) => (v === 'materials' ? null : 'materials'))
                  }
                  aria-expanded={openAccordion === 'materials'}
                  className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#F4EFE3] cursor-pointer"
                >
                  <span>{t.product.materialsTitle}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#B38B3E] transition-transform ${
                      openAccordion === 'materials' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'materials' && (
                  <div className="pb-5 text-xs sm:text-sm text-[#9D9E9E] space-y-2">
                    {product.materialsAndCare.map((line, i) => (
                      <p key={i}>— {line[lang]}</p>
                    ))}
                    {product.details.map((line, i) => (
                      <p key={`d-${i}`} className="text-[#F4EFE3]/85">
                        · {line[lang]}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion((v) => (v === 'shipping' ? null : 'shipping'))
                  }
                  aria-expanded={openAccordion === 'shipping'}
                  className="w-full py-4 flex items-center justify-between text-left text-sm font-medium text-[#F4EFE3] cursor-pointer"
                >
                  <span>{t.product.shippingTitle}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#B38B3E] transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-5 text-xs sm:text-sm text-[#9D9E9E] leading-relaxed">
                    {t.product.shippingBody}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Completa o look */}
        {related.length > 0 && (
          <section className="mt-24 pt-14 border-t border-[#B38B3E]/30">
            <h2 className="font-editorial font-semibold text-3xl text-[#F4EFE3] mb-8">
              {t.product.completeLook}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} surface="dark" />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Modal Guia de Tamanhos */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.product.sizeGuide}
        >
          <div className="w-full max-w-lg bg-[#0A0A0A]">
            <GoldFrame innerClassName="p-6 sm:p-8 bg-[#0A0A0A] relative">
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label={t.nav.close}
                className="absolute top-4 right-4 p-2 text-[#9D9E9E] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3 className="font-editorial font-semibold text-2xl text-[#F4EFE3] mb-2">
                {t.product.sizeGuide}
              </h3>
              <p className="text-xs text-[#9D9E9E] mb-5">
                {lang === 'pt'
                  ? 'Medidas da peça em centímetros (tolerância artesanal ±1 cm).'
                  : 'Garment measurements in centimetres (craft tolerance ±1 cm).'}
              </p>

              <table className="w-full text-xs text-left border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-[#B38B3E]/40 text-[#B38B3E]">
                    <th className="py-2">Tam.</th>
                    <th className="py-2">{lang === 'pt' ? 'Peito' : 'Chest'}</th>
                    <th className="py-2">{lang === 'pt' ? 'Ombros' : 'Shoulder'}</th>
                    <th className="py-2">{lang === 'pt' ? 'Comprimento' : 'Length'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#B38B3E]/15 text-[#F4EFE3]">
                  {[
                    ['XS', '98 cm', '44 cm', '65 cm'],
                    ['S', '104 cm', '46 cm', '67 cm'],
                    ['M', '110 cm', '48 cm', '69 cm'],
                    ['L', '116 cm', '50 cm', '71 cm'],
                    ['XL', '122 cm', '52 cm', '73 cm'],
                  ].map((row) => (
                    <tr key={row[0]}>
                      <td className="py-2.5 font-medium">{row[0]}</td>
                      <td className="py-2.5">{row[1]}</td>
                      <td className="py-2.5">{row[2]}</td>
                      <td className="py-2.5">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GoldFrame>
          </div>
        </div>
      )}

      {/* Modal Zoom de Fotografia */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label={t.nav.close}
            className="fixed top-6 right-6 p-2 text-white border border-[#B38B3E]/50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.images.gallery[selectedImage] || product.images.primary}
            alt={product.name[lang]}
            className="max-h-[90vh] max-w-[92vw] object-contain"
          />
        </div>
      )}

      {/* Barra de compra sticky em mobile (<= 60px altura) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[60px] bg-[#0A0A0A]/95 backdrop-blur-sm border-t border-[#B38B3E]/50 px-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-[#9D9E9E] truncate">
            {product.name[lang]} · {selectedSize}
          </p>
          <p className="text-sm font-semibold tabular-nums text-[#F4EFE3]">
            {formatPrice(product.priceEur)}
          </p>
        </div>
        <Button
          size="sm"
          variant="primary"
          disabled={!canAddMore}
          onClick={handleAdd}
        >
          {justAdded
            ? t.product.added
            : !canAddMore && stockCount > 0
            ? lang === 'pt'
              ? 'Máx. no saco'
              : 'Max in bag'
            : t.product.addToCart}
        </Button>
      </div>
    </div>
  );
};
