'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  PRODUCTS,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  type CategoryKey,
  type Language,
  getProductById,
} from '@/data/products';
import { I18N, type TranslationDict } from '@/data/translations';

export type ThemeMode = 'light' | 'dark';
export type SortOption = 'featured' | 'price_asc' | 'price_desc';

export interface CartItem {
  key: string;
  productId: string;
  colorIndex: number;
  size: string;
  qty: number;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}

interface StoreContextValue {
  lang: Language;
  dict: TranslationDict;
  theme: ThemeMode;
  category: 'all' | CategoryKey;
  sort: SortOption;
  search: string;
  wishlistOnly: boolean;
  wishlist: string[];
  cart: CartItem[];
  promoApplied: boolean;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  quickViewProductId: string | null;
  toasts: ToastMessage[];
  totals: {
    subtotal: number;
    discount: number;
    afterDiscount: number;
    shipping: number;
    total: number;
    totalItems: number;
  };
  toggleLanguage: () => void;
  toggleTheme: () => void;
  selectCategory: (cat: 'all' | CategoryKey) => void;
  setSort: (sort: SortOption) => void;
  setSearch: (q: string) => void;
  toggleWishlistFilter: () => void;
  toggleWishlistItem: (productId: string) => void;
  resetFilters: () => void;
  addToCart: (productId: string, colorIndex: number, size: string, qty: number) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeCartItem: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  showToast: (message: string, type?: 'success' | 'error') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const DEFAULT_CART: CartItem[] = [
  {
    key: 'p9_Warm Tan_One Size',
    productId: 'p9',
    colorIndex: 0,
    size: 'One Size',
    qty: 1,
  },
];

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('ar');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [category, setCategory] = useState<'all' | CategoryKey>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [search, setSearch] = useState('');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>(['p1', 'p5']);
  const [cart, setCart] = useState<CartItem[]>(DEFAULT_CART);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state from localStorage on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('hasnaa_lang') as Language | null;
      if (savedLang === 'ar' || savedLang === 'en') {
        setLang(savedLang);
        document.documentElement.lang = savedLang;
        document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
      }

      const isDark = document.documentElement.classList.contains('dark');
      setTheme(isDark ? 'dark' : 'light');

      const savedCart = localStorage.getItem('hasnaa_cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }

      const savedWishlist = localStorage.getItem('hasnaa_wishlist');
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('hasnaa_cart', JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('hasnaa_wishlist', JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => {
      const next: Language = prev === 'ar' ? 'en' : 'ar';
      document.documentElement.lang = next;
      document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
      try {
        localStorage.setItem('hasnaa_lang', next);
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    const isDark = document.documentElement.classList.toggle('dark');
    const nextTheme: ThemeMode = isDark ? 'dark' : 'light';
    setTheme(nextTheme);
    try {
      localStorage.setItem('hasnaa_theme', nextTheme);
    } catch {
      // Ignore
    }
  }, []);

  const selectCategory = useCallback((cat: 'all' | CategoryKey) => {
    setCategory(cat);
    setWishlistOnly(false);
  }, []);

  const toggleWishlistFilter = useCallback(() => {
    setWishlistOnly((prev) => !prev);
  }, []);

  const toggleWishlistItem = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(lang === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(lang === 'ar' ? 'تمت الإضافة إلى المفضلة ♥' : 'Added to wishlist ♥');
        return [...prev, productId];
      });
    },
    [lang, showToast]
  );

  const resetFilters = useCallback(() => {
    setCategory('all');
    setSearch('');
    setSort('featured');
    setWishlistOnly(false);
  }, []);

  const addToCart = useCallback(
    (productId: string, colorIndex: number, size: string, qty: number) => {
      const product = getProductById(productId);
      if (!product) return;
      const colorObj = product.colors[colorIndex] || product.colors[0];
      const itemKey = `${productId}_${colorObj.nameEn}_${size}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === itemKey);
        if (existing) {
          return prev.map((i) => (i.key === itemKey ? { ...i, qty: i.qty + qty } : i));
        }
        return [...prev, { key: itemKey, productId, colorIndex, size, qty }];
      });
    },
    []
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeCartItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoApplied(false);
  }, []);

  const applyPromoCode = useCallback((code: string) => {
    if (code.trim().toUpperCase() === 'HASNAA10') {
      setPromoApplied(true);
      return true;
    }
    return false;
  }, []);

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shipping;
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        lang,
        dict: I18N[lang],
        theme,
        category,
        sort,
        search,
        wishlistOnly,
        wishlist,
        cart,
        promoApplied,
        isCartOpen,
        isCheckoutOpen,
        quickViewProductId,
        toasts,
        totals: { subtotal, discount, afterDiscount, shipping, total, totalItems },
        toggleLanguage,
        toggleTheme,
        selectCategory,
        setSort,
        setSearch,
        toggleWishlistFilter,
        toggleWishlistItem,
        resetFilters,
        addToCart,
        updateCartQty,
        removeCartItem,
        clearCart,
        applyPromoCode,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openCheckout: () => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        },
        closeCheckout: () => setIsCheckoutOpen(false),
        openQuickView: (id: string) => setQuickViewProductId(id),
        closeQuickView: () => setQuickViewProductId(null),
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
