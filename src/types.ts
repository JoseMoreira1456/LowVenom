export type Language = 'pt' | 'en';

export type RoutePath =
  | '/'
  | '/loja'
  | '/colecoes'
  | '/a-marca'
  | '/lookbook'
  | '/contactos'
  | '/conta'
  | '/checkout'
  | '/legal/termos'
  | '/legal/privacidade'
  | '/legal/cookies'
  | '/legal/envios'
  | '/legal/ral'
  | `/produto/${string}`
  | string;

export type ProductCategory = 'casacos' | 't-shirts' | 'camisas' | 'acessorios';

export type ProductTag = 'new' | 'limited' | null;

export interface BilingualText {
  pt: string;
  en: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: BilingualText;
  collection: BilingualText;
  category: ProductCategory;
  priceEur: number; // [PLACEHOLDER] Preço indicativo até definição final
  tag: ProductTag;
  colors: {
    id: string;
    name: BilingualText;
    hex: string;
  }[];
  sizes: string[];
  stock: Record<string, number>;
  images: {
    primary: string;
    secondary: string;
    gallery: string[];
    caption: BilingualText;
  };
  description: BilingualText;
  materialsAndCare: BilingualText[];
  details: BilingualText[];
  relatedIds: string[];
}

export interface CartItem {
  productId: string;
  size: string;
  colorId: string;
  quantity: number;
}

export interface CookieConsent {
  decided: boolean;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: {
    name: string;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  status: BilingualText;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

export interface CustomerAccount {
  signedIn: boolean;
  name: string;
  email: string;
  defaultAddress: {
    street: string;
    postalCode: string;
    city: string;
    country: string;
    phone: string;
  };
}
