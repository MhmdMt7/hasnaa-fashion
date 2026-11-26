'use client';

import { Copy } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function PromoBanner() {
  const { lang, dict, showToast } = useStore();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('HASNAA10');
    } catch {
      // Ignore clipboard fallback
    }
    showToast(lang === 'ar' ? 'تم نسخ كود الخصم HASNAA10' : 'Promo code HASNAA10 copied!');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="bg-espresso dark:bg-obsidianCard text-cream dark:text-ivoryText border border-transparent dark:border-obsidianBorder rounded-3xl p-8 sm:p-12 relative overflow-hidden transition-colors duration-300">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 dark:bg-obsidian text-gold dark:text-goldLuminous text-xs font-bold">
              {dict.promo_tag}
            </span>
            <h3 className="brand-serif text-2xl sm:text-3xl font-bold">{dict.promo_title}</h3>
            <p className="text-cream/80 dark:text-stoneText text-sm sm:text-base max-w-2xl">
              {dict.promo_desc}
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 bg-gold dark:bg-goldLuminous hover:bg-white text-espresso dark:text-obsidian font-bold px-6 py-3.5 rounded-full transition-colors shadow-lg"
            >
              <Copy className="w-4 h-4" />
              <span>{dict.promo_copy_btn}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
