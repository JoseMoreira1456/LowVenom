import React, { useEffect } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { Button, SafeImage } from './BrandPrimitives';

const FREE_SHIPPING_THRESHOLD = 250;

export const CartDrawer: React.FC = () => {
  const {
    lang,
    t,
    cart,
    cartOpen,
    setCartOpen,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    navigate,
    formatPrice,
  } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && cartOpen) setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const shippingCost = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 12;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={t.cart.title}>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-[#0A0A0A] border-l border-[#B38B3E]/60 text-white flex flex-col h-full">
        <div className="px-6 py-5 border-b border-[#B38B3E]/30 flex items-center justify-between">
          <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3]">{t.cart.title}</h2>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label={t.nav.close}
            className="p-2 text-[#9D9E9E] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Barra de envio gratuito */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#121111] border-b border-[#B38B3E]/20 text-xs text-[#F4EFE3]/90">
            <p>
              {remaining === 0
                ? t.cart.freeShippingUnlocked
                : t.cart.freeShippingRemaining.replace('{amount}', formatPrice(remaining))}
            </p>
            <div className="mt-2 h-[2px] w-full bg-[#231F20]">
              <div
                className="h-full bg-[#B38B3E] transition-all duration-300"
                style={{ width: `${Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Itens */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-editorial italic text-2xl text-[#F4EFE3] mb-2">
                {t.cart.emptyTitle}
              </p>
              <p className="text-sm text-[#9D9E9E] max-w-xs mb-6">{t.cart.emptyBody}</p>
              <Button
                variant="primary"
                onClick={() => {
                  setCartOpen(false);
                  navigate('/loja');
                }}
              >
                {t.cart.exploreShop}
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-[#B38B3E]/20">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const color = product.colors.find((c) => c.id === item.colorId);
                const maxStock = product.stock[item.size] ?? 0;
                const atMaxStock = item.quantity >= maxStock;

                return (
                  <li
                    key={`${item.productId}-${item.size}-${item.colorId}`}
                    className="py-5 first:pt-0 flex gap-4"
                  >
                    <a
                      href={`#/produto/${product.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setCartOpen(false);
                        navigate(`/produto/${product.slug}`);
                      }}
                      className="w-20 h-24 shrink-0 border border-[#B38B3E]/30 bg-[#121111] overflow-hidden"
                    >
                      <SafeImage
                        src={product.images.primary}
                        alt={product.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </a>

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <a
                            href={`#/produto/${product.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setCartOpen(false);
                              navigate(`/produto/${product.slug}`);
                            }}
                            className="font-editorial font-semibold text-base text-[#F4EFE3] hover:text-[#B38B3E] transition-colors truncate"
                          >
                            {product.name[lang]}
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.size, item.colorId)
                            }
                            aria-label={t.cart.remove}
                            className="text-[#9D9E9E] hover:text-white p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <p className="text-xs text-[#9D9E9E] mt-1">
                          {t.cart.size}: {item.size} · {color?.name[lang]}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center border border-[#B38B3E]/40">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(
                                  item.productId,
                                  item.size,
                                  item.colorId,
                                  item.quantity - 1
                                )
                              }
                              aria-label={lang === 'pt' ? 'Diminuir quantidade' : 'Decrease quantity'}
                              className="p-1.5 text-[#F4EFE3] hover:bg-[#121111] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs tabular-nums">{item.quantity}</span>
                            <button
                              type="button"
                              disabled={atMaxStock}
                              onClick={() =>
                                updateCartQty(
                                  item.productId,
                                  item.size,
                                  item.colorId,
                                  item.quantity + 1
                                )
                              }
                              aria-label={lang === 'pt' ? 'Aumentar quantidade' : 'Increase quantity'}
                              className="p-1.5 text-[#F4EFE3] hover:bg-[#121111] cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          {atMaxStock && (
                            <span className="text-[10px] uppercase tracking-wider text-[#B38B3E]">
                              {lang === 'pt' ? 'Máx.' : 'Max'}
                            </span>
                          )}
                        </div>

                        <span className="text-sm font-medium tabular-nums text-[#F4EFE3]">
                          {formatPrice(product.priceEur * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Rodapé do saco */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#B38B3E]/40 bg-[#121111] flex flex-col gap-3">
            <p className="font-editorial italic text-sm text-[#F4EFE3]/85">
              {t.cart.packagingNote}
            </p>
            <div className="flex justify-between text-xs text-[#9D9E9E]">
              <span>{t.cart.subtotal}</span>
              <span className="tabular-nums text-[#F4EFE3]">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#9D9E9E]">
              <span>{t.cart.shippingLabel}</span>
              <span className="tabular-nums text-[#F4EFE3]">
                {shippingCost === 0 ? t.cart.shippingFree : formatPrice(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between text-sm font-semibold pt-2 border-t border-[#B38B3E]/25">
              <span>{t.cart.total}</span>
              <span className="tabular-nums">{formatPrice(cartSubtotal + shippingCost)}</span>
            </div>

            <Button
              variant="primary"
              className="w-full mt-2"
              onClick={() => {
                setCartOpen(false);
                navigate('/checkout');
              }}
            >
              {t.cart.checkout}
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
};
