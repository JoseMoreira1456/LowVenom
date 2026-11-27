import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CartItem,
  CookieConsent,
  CustomerAccount,
  Language,
  OrderRecord,
  RoutePath,
} from '../types';
import { COPY, Translations } from '../data/i18n';
import { PRODUCTS } from '../data/products';
import { getStoredConsent, saveConsent, trackEvent } from '../utils/analytics';

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
  route: RoutePath;
  navigate: (path: RoutePath) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, size: string, colorId: string, quantity?: number) => void;
  updateCartQty: (productId: string, size: string, colorId: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, colorId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cookieConsent: CookieConsent;
  updateCookieConsent: (analytics: boolean, marketing: boolean) => void;
  account: CustomerAccount;
  signIn: (email: string, name?: string) => void;
  signOut: () => void;
  updateDefaultAddress: (address: CustomerAccount['defaultAddress']) => void;
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
  formatPrice: (eur: number) => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'lowvenom_cart_v1';
const WISHLIST_KEY = 'lowvenom_wishlist_v1';
const ACCOUNT_KEY = 'lowvenom_account_v1';
const ORDERS_KEY = 'lowvenom_orders_v1';
const LANG_KEY = 'lowvenom_lang_v1';

function parseHashRoute(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '');
  return hash && hash.startsWith('/') ? hash : '/';
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : 'pt';
    } catch {
      return 'pt';
    }
  });

  const [route, setRoute] = useState<RoutePath>(() => parseHashRoute());
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_KEY);
      return raw ? (JSON.parse(raw) as string[]) : ['lv-jacket-01'];
    } catch {
      return [];
    }
  });

  const [account, setAccount] = useState<CustomerAccount>(() => {
    try {
      const raw = localStorage.getItem(ACCOUNT_KEY);
      if (raw) return JSON.parse(raw) as CustomerAccount;
    } catch {
      // ignore
    }
    return {
      signedIn: false,
      name: '',
      email: '',
      defaultAddress: {
        street: '',
        postalCode: '',
        city: '',
        country: 'Portugal',
        phone: '',
      },
    };
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? (JSON.parse(raw) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [cookieConsent, setCookieConsent] = useState<CookieConsent>(() => getStoredConsent());

  // Sincronização de idioma no <html> e localStorage
  const setLang = useCallback((next: Language) => {
    setLangState(next);
    document.documentElement.lang = next === 'pt' ? 'pt-PT' : 'en';
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  }, [lang]);

  // Navegação via hash para suporte completo a Back/Forward
  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((path: RoutePath) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    if (window.location.hash !== `#${target}`) {
      window.location.hash = `#${target}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setRoute(target);
  }, []);

  // Persistência local
  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
    } catch {
      // ignore
    }
  }, [account]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const addToCart = useCallback(
    (productId: string, size: string, colorId: string, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const maxStock = product ? (product.stock[size] ?? 0) : 0;
      if (maxStock <= 0) return;

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === productId && item.size === size && item.colorId === colorId
        );
        if (idx >= 0) {
          const updated = [...prev];
          const nextQty = Math.min(maxStock, updated[idx].quantity + quantity);
          updated[idx] = { ...updated[idx], quantity: nextQty };
          return updated;
        }
        return [...prev, { productId, size, colorId, quantity: Math.min(maxStock, quantity) }];
      });
      if (product) {
        trackEvent('add_to_cart', {
          sku: product.sku,
          name: product.name.pt,
          price: product.priceEur,
          size,
          quantity,
        });
      }
      setCartOpen(true);
    },
    []
  );

  const updateCartQty = useCallback(
    (productId: string, size: string, colorId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (i) => !(i.productId === productId && i.size === size && i.colorId === colorId)
          )
        );
        return;
      }
      const product = PRODUCTS.find((p) => p.id === productId);
      const maxStock = product ? (product.stock[size] ?? 99) : 99;
      const clampedQty = Math.min(maxStock, quantity);
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size && i.colorId === colorId
            ? { ...i, quantity: clampedQty }
            : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string, colorId: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.size === size && i.colorId === colorId)
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const updateCookieConsent = useCallback((analytics: boolean, marketing: boolean) => {
    const next: CookieConsent = {
      decided: true,
      essential: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    saveConsent(next);
    setCookieConsent(next);
  }, []);

  const signIn = useCallback((email: string, name?: string) => {
    setAccount((prev) => ({
      ...prev,
      signedIn: true,
      email,
      name: name || email.split('@')[0],
    }));
  }, []);

  const signOut = useCallback(() => {
    setAccount((prev) => ({ ...prev, signedIn: false }));
  }, []);

  const updateDefaultAddress = useCallback((defaultAddress: CustomerAccount['defaultAddress']) => {
    setAccount((prev) => ({ ...prev, defaultAddress }));
  }, []);

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setAccount((prev) => ({
      ...prev,
      defaultAddress: {
        street: order.shippingAddress.address,
        postalCode: order.shippingAddress.postalCode,
        city: order.shippingAddress.city,
        country: order.shippingAddress.country,
        phone: prev.defaultAddress.phone,
      },
    }));
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return acc + (product ? product.priceEur * item.quantity : 0);
  }, 0);

  const formatPrice = useCallback(
    (eur: number) =>
      new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-IE', {
        style: 'currency',
        currency: 'EUR',
      }).format(eur),
    [lang]
  );

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        t: COPY[lang],
        route,
        navigate,
        cart,
        cartCount,
        cartSubtotal,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        searchOpen,
        setSearchOpen,
        cookieConsent,
        updateCookieConsent,
        account,
        signIn,
        signOut,
        updateDefaultAddress,
        orders,
        addOrder,
        formatPrice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
