'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import type { CategoryKey } from '@/data/products';

export function Footer() {
  const { lang, dict, selectCategory } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  const handleCat = (cat: CategoryKey) => {
    selectCategory(cat);
    if (pathname !== '/') {
      router.push('/#catalog-section');
    } else {
      window.scrollTo({ top: 500, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white dark:bg-obsidianCard border-t border-sand dark:border-obsidianBorder pt-12 pb-8 text-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-sand dark:border-obsidianBorder">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-espresso dark:bg-obsidian text-cream dark:text-goldLuminous border border-gold/50 dark:border-goldLuminous/50 flex items-center justify-center font-serif font-bold">
                H
              </div>
              <div className="flex flex-col">
                {lang === 'ar' ? (
                  <>
                    <span className="brand-serif font-bold text-xl text-espresso dark:text-ivoryText leading-none">
                      حسناء <span className="text-gold dark:text-goldLuminous font-light mx-1">|</span>{' '}
                      <span className="font-serif tracking-[0.18em] text-base font-semibold uppercase">
                        HASNAA
                      </span>
                    </span>
                    <span className="text-[10px] text-gold dark:text-goldLuminous font-semibold tracking-[0.16em] uppercase mt-1">
                      أناقة مختارة • CURATED ELEGANCE
                    </span>
                  </>
                ) : (
                  <>
                    <span className="font-serif font-bold text-xl tracking-[0.2em] text-espresso dark:text-ivoryText leading-none uppercase">
                      HASNAA <span className="text-gold dark:text-goldLuminous font-light mx-1">|</span>{' '}
                      <span className="font-arabic text-lg font-bold tracking-normal">حسناء</span>
                    </span>
                    <span className="text-[10px] text-gold dark:text-goldLuminous font-semibold tracking-[0.2em] uppercase mt-1">
                      CURATED ELEGANCE • أناقة مختارة
                    </span>
                  </>
                )}
              </div>
            </div>
            <p className="text-taupe dark:text-stoneText max-w-md leading-relaxed">
              {dict.footer_about}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-espresso dark:text-ivoryText mb-3">
              {dict.footer_links_title}
            </h4>
            <ul className="space-y-2 text-taupe dark:text-stoneText">
              <li>
                <button
                  onClick={() => handleCat('casual')}
                  className="hover:text-gold dark:hover:text-goldLuminous transition-colors"
                >
                  {dict.nav_casual}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCat('accessories')}
                  className="hover:text-gold dark:hover:text-goldLuminous transition-colors"
                >
                  {dict.nav_accessories}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleCat('bags_shoes')}
                  className="hover:text-gold dark:hover:text-goldLuminous transition-colors"
                >
                  {dict.nav_bags_shoes}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-espresso dark:text-ivoryText mb-3">
              {dict.footer_payment_title}
            </h4>
            <div className="flex flex-wrap gap-2 text-espresso dark:text-ivoryText">
              {['VISA', 'Mastercard', 'InstaPay', 'Vodafone Cash'].map((pm) => (
                <span
                  key={pm}
                  className="px-3 py-1.5 rounded-lg bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder text-xs font-bold"
                >
                  {pm}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-taupe dark:text-stoneText">
          <p>{dict.footer_rights}</p>
          <p>{dict.footer_currency}</p>
        </div>
      </div>
    </footer>
  );
}
