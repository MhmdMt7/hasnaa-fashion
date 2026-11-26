'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Plus, Eye } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice, getCategoryLabel, type Product } from '@/data/products';

export function ProductCard({ product }: { product: Product }) {
  const { lang, dict, wishlist, toggleWishlistItem, addToCart, openQuickView, showToast } =
    useStore();

  const isFav = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 0, product.sizes[0], 1);
    showToast(
      lang === 'ar'
        ? `تمت إضافة "${product.title.ar}" إلى الحقيبة`
        : `Added "${product.title.en}" to your bag`
    );
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product.id);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlistItem(product.id);
  };

  return (
    <article className="group bg-white dark:bg-obsidianCard rounded-3xl border border-sand/80 dark:border-obsidianBorder overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link href={`/products/${product.slug}`} className="flex flex-col flex-1">
        {/* Product Image Wrapper */}
        <div className="relative aspect-[4/5] bg-cream dark:bg-obsidian overflow-hidden">
          {product.badge && (
            <span className="absolute top-3 start-3 z-10 bg-espresso/90 dark:bg-obsidianCard/90 text-cream dark:text-goldLuminous border border-transparent dark:border-goldLuminous/30 text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-xs">
              {product.badge[lang]}
            </span>
          )}

          <button
            type="button"
            onClick={handleWishlist}
            className="absolute top-3 end-3 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-obsidianCard/90 hover:bg-white dark:hover:bg-obsidian border border-transparent dark:border-obsidianBorder flex items-center justify-center shadow-sm transition-transform active:scale-90"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                isFav
                  ? 'fill-gold text-gold dark:fill-goldLuminous dark:text-goldLuminous'
                  : 'text-espresso dark:text-ivoryText'
              }`}
            />
          </button>

          <Image
            src={product.image}
            alt={product.title[lang]}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Hover Quick Action Bar */}
          <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex gap-2 z-10">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex-1 bg-espresso/95 dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian text-xs font-bold py-2.5 px-3 rounded-full shadow-md backdrop-blur-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{dict.add_to_bag}</span>
            </button>
            <button
              type="button"
              onClick={handleQuickView}
              className="bg-white/95 dark:bg-obsidianCard/95 hover:bg-cream dark:hover:bg-obsidian text-espresso dark:text-ivoryText p-2.5 rounded-full shadow-md border border-sand/60 dark:border-obsidianBorder transition-colors"
              title={dict.quick_view}
              aria-label={dict.quick_view}
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Card Details */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            <span className="text-[11px] font-semibold text-gold dark:text-goldLuminous">
              {getCategoryLabel(product.category, lang)}
            </span>
            <h3 className="font-bold text-espresso dark:text-ivoryText text-base mt-0.5 line-clamp-1 group-hover:text-gold dark:group-hover:text-goldLuminous transition-colors">
              {product.title[lang]}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-sand/60 dark:border-obsidianBorder">
            <span className="font-bold text-espresso dark:text-ivoryText text-base">
              {formatPrice(product.price, lang)}
            </span>
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <span
                  key={c.nameEn}
                  className="w-3.5 h-3.5 rounded-full border border-espresso/20 dark:border-ivoryText/30 shadow-2xs"
                  style={{ backgroundColor: c.hex }}
                  title={lang === 'ar' ? c.nameAr : c.nameEn}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
