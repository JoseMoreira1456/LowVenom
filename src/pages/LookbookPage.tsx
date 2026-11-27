import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_FRAMES, PRODUCTS } from '../data/products';
import { Button, SafeImage } from '../components/BrandPrimitives';

export const LookbookPage: React.FC = () => {
  const { lang, t, navigate } = useStore();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowRight')
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % LOOKBOOK_FRAMES.length));
      else if (e.key === 'ArrowLeft')
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeFrame = activeIndex !== null ? LOOKBOOK_FRAMES[activeIndex] : null;
  const activeProduct = activeFrame
    ? PRODUCTS.find((p) => p.id === activeFrame.productId)
    : null;

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="border-b border-[#B38B3E]/35 pb-8 mb-12">
          <p className="font-editorial italic text-lg text-[#B38B3E]">
            {lang === 'pt' ? 'Coleção I — Editorial' : 'Collection I — Editorial'}
          </p>
          <h1 className="mt-1 font-rocker text-4xl sm:text-5xl text-white">
            {t.home.lookbookTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#9D9E9E] max-w-xl">
            {t.home.lookbookSubtitle}
          </p>
        </div>

        {/* Grelha editorial assimétrica */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[280px] gap-5">
          {LOOKBOOK_FRAMES.map((frame, index) => {
            const product = PRODUCTS.find((p) => p.id === frame.productId);
            return (
              <figure
                key={frame.id}
                className={`group relative overflow-hidden border border-[#B38B3E]/25 hover:border-[#B38B3E] bg-[#121111] transition-colors ${frame.span}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="block w-full h-full text-left cursor-pointer"
                >
                  <SafeImage
                    src={frame.image}
                    alt={frame.title[lang]}
                    caption={frame.caption[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-editorial font-semibold text-xl text-white">
                        {frame.title[lang]}
                      </p>
                      {product && (
                        <p className="text-xs text-[#F4EFE3]/80 mt-0.5">{product.name[lang]}</p>
                      )}
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#B38B3E]">
                      {lang === 'pt' ? 'Ampliar' : 'Inspect'}
                    </span>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Editorial */}
      {activeFrame && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t.nav.close}
            className="fixed top-6 right-6 p-2 text-white border border-[#B38B3E]/50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#0A0A0A] border border-[#B38B3E]/60 p-4 sm:p-6 items-center">
            <div className="md:col-span-7 aspect-[4/5] bg-[#121111] overflow-hidden">
              <SafeImage
                src={activeFrame.image}
                alt={activeFrame.title[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center justify-between text-xs tabular-nums text-[#B38B3E]">
                <span>
                  0{(activeIndex ?? 0) + 1} / 0{LOOKBOOK_FRAMES.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={lang === 'pt' ? 'Anterior' : 'Previous'}
                    onClick={() =>
                      setActiveIndex((i) =>
                        i === null
                          ? 0
                          : (i - 1 + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length
                      )
                    }
                    className="p-1.5 border border-[#B38B3E]/40 hover:border-[#B38B3E] text-[#F4EFE3] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'pt' ? 'Seguinte' : 'Next'}
                    onClick={() =>
                      setActiveIndex((i) =>
                        i === null ? 0 : (i + 1) % LOOKBOOK_FRAMES.length
                      )
                    }
                    className="p-1.5 border border-[#B38B3E]/40 hover:border-[#B38B3E] text-[#F4EFE3] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h2 className="font-editorial font-semibold text-3xl text-[#F4EFE3]">
                {activeFrame.title[lang]}
              </h2>
              <p className="text-xs text-[#9D9E9E]">{activeFrame.caption[lang]}</p>

              {activeProduct && (
                <div className="pt-4 border-t border-[#B38B3E]/25">
                  <p className="text-xs uppercase tracking-[0.12em] text-[#B38B3E] mb-1">
                    {lang === 'pt' ? 'Peça em destaque' : 'Featured piece'}
                  </p>
                  <p className="font-editorial text-xl text-white mb-4">
                    {activeProduct.name[lang]}
                  </p>
                  <Button
                    variant="primary"
                    onClick={() => {
                      setActiveIndex(null);
                      navigate(`/produto/${activeProduct.slug}`);
                    }}
                  >
                    {lang === 'pt' ? 'Ver peça na loja' : 'View garment'}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
