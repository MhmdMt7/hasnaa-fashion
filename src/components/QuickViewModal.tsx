'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ShoppingBag, ExternalLink } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice, getCategoryLabel, getProductById } from '@/data/products';

export function QuickViewModal() {
  const {
    lang,
    dict,
    quickViewProductId,
    closeQuickView,
    addToCart,
    openCart,
  } = useStore();

  const product = quickViewProductId ? getProductById(quickViewProductId) : null;
  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (product) {
      setColorIndex(0);
      setSize(product.sizes[0]);
      setQty(1);
    }
  }, [product]);

  if (!product) return null;

  const activeColor = product.colors[colorIndex] || product.colors[0];

  const handleAdd = () => {
    addToCart(product.id, colorIndex, size || product.sizes[0], qty);
    closeQuickView();
    openCart();
  };

  return (
    <div
      onClick={closeQuickView}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 dark:bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-obsidianCard rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-sand dark:border-obsidianBorder animate-fade-in max-h-[92vh] flex flex-col transition-colors duration-300"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-sand dark:border-obsidianBorder">
          <span className="text-xs font-bold text-gold dark:text-goldLuminous bg-cream dark:bg-obsidian px-3 py-1 rounded-full border border-sand/60 dark:border-obsidianBorder">
            {getCategoryLabel(product.category, lang)}
          </span>
          <button
            onClick={closeQuickView}
            className="p-2 rounded-full hover:bg-cream dark:hover:bg-obsidian text-espresso dark:text-ivoryText transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="rounded-2xl overflow-hidden bg-cream dark:bg-obsidian aspect-[4/5] relative border border-sand/50 dark:border-obsidianBorder">
            <Image
              src={product.image}
              alt={product.title[lang]}
              fill
              sizes="(max-width: 768px) 90vw, 350px"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 start-3 bg-espresso dark:bg-obsidianCard text-cream dark:text-goldLuminous border border-transparent dark:border-goldLuminous/30 text-xs font-bold px-3 py-1 rounded-full">
                {product.badge[lang]}
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h3 className="brand-serif text-2xl font-bold text-espresso dark:text-ivoryText">
                {product.title[lang]}
              </h3>
              <p className="text-xl font-bold text-gold dark:text-goldLuminous">
                {formatPrice(product.price, lang)}
              </p>
              <p className="text-sm text-taupe dark:text-stoneText leading-relaxed">
                {product.desc[lang]}
              </p>

              {/* Color Selector */}
              <div className="pt-2">
                <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-2">
                  <span>{dict.qv_color_label}</span>
                  <span className="text-gold dark:text-goldLuminous font-semibold ms-1">
                    {lang === 'ar' ? activeColor.nameAr : activeColor.nameEn}
                  </span>
                </label>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.nameEn}
                      type="button"
                      onClick={() => setColorIndex(idx)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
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
              <div className="pt-2">
                <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-2">
                  {dict.qv_size_label}
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        sz === size
                          ? 'bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian border-espresso dark:border-goldLuminous'
                          : 'bg-cream dark:bg-obsidian text-espresso dark:text-ivoryText border-sand dark:border-obsidianBorder hover:border-gold dark:hover:border-goldLuminous'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-sand dark:border-obsidianBorder space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-sand dark:border-obsidianBorder rounded-full bg-cream dark:bg-obsidian px-2 py-1 text-espresso dark:text-ivoryText">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-obsidianCard flex items-center justify-center font-bold"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-sm">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-8 h-8 rounded-full hover:bg-white dark:hover:bg-obsidianCard flex items-center justify-center font-bold"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold py-3 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{dict.qv_add_btn}</span>
                </button>
              </div>

              <Link
                href={`/products/${product.slug}`}
                onClick={closeQuickView}
                className="w-full py-2 text-xs font-semibold text-taupe dark:text-stoneText hover:text-gold dark:hover:text-goldLuminous flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{dict.view_details}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
