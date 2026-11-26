'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice, getCategoryLabel, type Product } from '@/data/products';
import { ProductCard } from './ProductCard';

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { lang, dict, wishlist, toggleWishlistItem, addToCart, openCart } = useStore();
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  const isFav = wishlist.includes(product.id);
  const activeColor = product.colors[colorIndex] || product.colors[0];

  const handleAdd = () => {
    addToCart(product.id, colorIndex, size, qty);
    openCart();
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs sm:text-sm text-taupe dark:text-stoneText mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 hover:text-gold dark:hover:text-goldLuminous transition-colors font-semibold"
        >
          <ArrowRight className="w-4 h-4 ltr:rotate-180" />
          <span>{dict.back_to_store}</span>
        </Link>
        <span>/</span>
        <span>{getCategoryLabel(product.category, lang)}</span>
        <span>/</span>
        <span className="text-espresso dark:text-ivoryText font-bold truncate">
          {product.title[lang]}
        </span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Image */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-cream dark:bg-obsidianCard border border-sand dark:border-obsidianBorder shadow-lg">
            <Image
              src={product.image}
              alt={product.title[lang]}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-4 start-4 bg-espresso/90 dark:bg-obsidianCard/90 text-cream dark:text-goldLuminous border border-transparent dark:border-goldLuminous/30 text-xs font-bold px-3.5 py-1.5 rounded-full">
                {product.badge[lang]}
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <span className="inline-block text-xs font-bold text-gold dark:text-goldLuminous bg-cream dark:bg-obsidianCard px-3 py-1 rounded-full border border-sand dark:border-obsidianBorder">
              {getCategoryLabel(product.category, lang)}
            </span>
            <h1 className="brand-serif text-3xl sm:text-4xl font-bold text-espresso dark:text-ivoryText leading-tight">
              {product.title[lang]}
            </h1>
            <div className="flex items-center gap-4">
              <p className="text-2xl font-bold text-gold dark:text-goldLuminous">
                {formatPrice(product.price, lang)}
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <Check className="w-3.5 h-3.5" />
                {dict.in_stock}
              </span>
            </div>
            <p className="text-taupe dark:text-stoneText text-sm sm:text-base leading-relaxed pt-2">
              {product.desc[lang]}
            </p>
          </div>

          {/* Color Selector */}
          <div className="pt-2">
            <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-2.5">
              <span>{dict.qv_color_label}</span>
              <span className="text-gold dark:text-goldLuminous font-semibold ms-1.5">
                {lang === 'ar' ? activeColor.nameAr : activeColor.nameEn}
              </span>
            </label>
            <div className="flex items-center gap-3">
              {product.colors.map((c, idx) => (
                <button
                  key={c.nameEn}
                  type="button"
                  onClick={() => setColorIndex(idx)}
                  className={`w-9 h-9 rounded-full border-2 transition-all ${
                    idx === colorIndex
                      ? 'border-gold dark:border-goldLuminous scale-110 ring-2 ring-gold/30 dark:ring-goldLuminous/30'
                      : 'border-sand dark:border-obsidianBorder'
                  }`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={lang === 'ar' ? c.nameAr : c.nameEn}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-2.5">
              {dict.qv_size_label}
            </label>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    sz === size
                      ? 'bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian border-espresso dark:border-goldLuminous'
                      : 'bg-cream dark:bg-obsidianCard text-espresso dark:text-ivoryText border-sand dark:border-obsidianBorder hover:border-gold dark:hover:border-goldLuminous'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-sand dark:border-obsidianBorder flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-sand dark:border-obsidianBorder rounded-full bg-cream dark:bg-obsidianCard px-2 py-1.5 text-espresso dark:text-ivoryText">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-obsidian flex items-center justify-center font-bold"
              >
                -
              </button>
              <span className="w-9 text-center font-bold text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-obsidian flex items-center justify-center font-bold"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold py-3.5 px-7 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{dict.qv_add_btn}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlistItem(product.id)}
              className="p-3.5 rounded-full border border-sand dark:border-obsidianBorder bg-white dark:bg-obsidianCard hover:border-gold dark:hover:border-goldLuminous transition-colors"
              aria-label="Wishlist"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFav
                    ? 'fill-gold text-gold dark:fill-goldLuminous dark:text-goldLuminous'
                    : 'text-espresso dark:text-ivoryText'
                }`}
              />
            </button>
          </div>

          {/* Trust Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs text-taupe dark:text-stoneText">
            <div className="flex items-center gap-2 bg-cream dark:bg-obsidianCard p-3 rounded-2xl border border-sand/60 dark:border-obsidianBorder">
              <ShieldCheck className="w-4 h-4 text-gold dark:text-goldLuminous shrink-0" />
              <span>{dict.trust_payment}</span>
            </div>
            <div className="flex items-center gap-2 bg-cream dark:bg-obsidianCard p-3 rounded-2xl border border-sand/60 dark:border-obsidianBorder">
              <Truck className="w-4 h-4 text-gold dark:text-goldLuminous shrink-0" />
              <span>{dict.trust_shipping}</span>
            </div>
            <div className="flex items-center gap-2 bg-cream dark:bg-obsidianCard p-3 rounded-2xl border border-sand/60 dark:border-obsidianBorder">
              <RefreshCw className="w-4 h-4 text-gold dark:text-goldLuminous shrink-0" />
              <span>{dict.trust_return}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-sand dark:border-obsidianBorder">
          <h2 className="brand-serif text-2xl font-bold text-espresso dark:text-ivoryText mb-7">
            {dict.related_products}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
