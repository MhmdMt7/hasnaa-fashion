'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Moon, Sun, Globe, Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { CategoryKey } from '@/data/products';

export function Header() {
  const {
    lang,
    dict,
    category,
    search,
    wishlist,
    wishlistOnly,
    totals,
    selectCategory,
    setSearch,
    resetFilters,
    toggleTheme,
    toggleLanguage,
    toggleWishlistFilter,
    openCart,
  } = useStore();

  const pathname = usePathname();
  const router = useRouter();

  const handleCategoryClick = (cat: 'all' | CategoryKey) => {
    selectCategory(cat);
    if (pathname !== '/') {
      router.push('/#catalog-section');
    } else {
      const el = document.getElementById('catalog-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    if (pathname !== '/' && val.trim().length > 0) {
      router.push('/#catalog-section');
    }
  };

  const navItems: { key: 'all' | CategoryKey; label: string }[] = [
    { key: 'all', label: dict.nav_all },
    { key: 'casual', label: dict.nav_casual },
    { key: 'accessories', label: dict.nav_accessories },
    { key: 'bags_shoes', label: dict.nav_bags_shoes },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream/95 dark:bg-obsidian/95 backdrop-blur-md border-b border-sand/80 dark:border-obsidianBorder transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => resetFilters()}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-espresso dark:bg-obsidianCard text-cream dark:text-goldLuminous border border-gold/50 dark:border-goldLuminous/50 flex items-center justify-center font-serif font-bold text-base sm:text-lg tracking-wider group-hover:bg-gold group-hover:text-espresso transition-colors duration-300">
              H
            </div>
            <div className="flex flex-col">
              {lang === 'ar' ? (
                <>
                  <span className="brand-serif font-bold text-lg sm:text-2xl tracking-tight leading-none text-espresso dark:text-ivoryText transition-colors">
                    حسناء <span className="text-gold dark:text-goldLuminous font-light mx-1">|</span>{' '}
                    <span className="font-serif tracking-[0.18em] text-sm sm:text-lg font-semibold uppercase">
                      HASNAA
                    </span>
                  </span>
                  <span className="text-[9px] sm:text-[11px] text-gold dark:text-goldLuminous font-semibold tracking-[0.16em] uppercase mt-1">
                    أناقة مختارة • CURATED ELEGANCE
                  </span>
                </>
              ) : (
                <>
                  <span className="font-serif font-bold text-lg sm:text-2xl tracking-[0.2em] leading-none text-espresso dark:text-ivoryText uppercase transition-colors">
                    HASNAA <span className="text-gold dark:text-goldLuminous font-light mx-1">|</span>{' '}
                    <span className="font-arabic text-base sm:text-xl font-bold tracking-normal">
                      حسناء
                    </span>
                  </span>
                  <span className="text-[9px] sm:text-[11px] text-gold dark:text-goldLuminous font-semibold tracking-[0.2em] uppercase mt-1">
                    CURATED ELEGANCE • أناقة مختارة
                  </span>
                </>
              )}
            </div>
          </Link>

          {/* Desktop Category Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => handleCategoryClick(item.key)}
                className={`transition-colors ${
                  category === item.key && pathname === '/'
                    ? 'text-gold dark:text-goldLuminous'
                    : 'text-taupe dark:text-stoneText hover:text-gold dark:hover:text-goldLuminous'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Search & Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <div className="hidden xl:flex items-center bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-full px-3.5 py-1.5 w-56 focus-within:border-gold dark:focus-within:border-goldLuminous transition-colors duration-300">
              <Search className="w-4 h-4 text-taupe dark:text-stoneText shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={dict.search_placeholder}
                className="bg-transparent border-none outline-none text-sm w-full px-2 text-espresso dark:text-ivoryText placeholder:text-taupe/60 dark:placeholder:text-stoneText/60"
              />
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="relative p-2 sm:p-2.5 rounded-full border border-sand dark:border-obsidianBorder bg-white dark:bg-obsidianCard hover:border-gold dark:hover:border-goldLuminous text-espresso dark:text-goldLuminous transition-all duration-300 shadow-xs group"
              aria-label="Toggle Light/Dark Mode"
              title="تبديل المظهر / Toggle Theme"
            >
              <Moon className="w-4 h-4 sm:w-[18px] sm:h-[18px] block dark:hidden transition-transform duration-300 group-hover:-rotate-12" />
              <Sun className="w-4 h-4 sm:w-[18px] sm:h-[18px] hidden dark:block transition-transform duration-300 group-hover:rotate-45" />
            </button>

            {/* Bilingual Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full border border-sand dark:border-obsidianBorder bg-white dark:bg-obsidianCard hover:border-gold dark:hover:border-goldLuminous text-xs sm:text-sm font-bold text-espresso dark:text-ivoryText transition-all duration-300 shadow-xs"
              title="Switch Language / تغيير اللغة"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold dark:text-goldLuminous" />
              <span>{dict.lang_btn}</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={() => {
                toggleWishlistFilter();
                if (pathname !== '/') router.push('/#catalog-section');
              }}
              className={`relative p-2 sm:p-2.5 rounded-full transition-colors duration-300 ${
                wishlistOnly
                  ? 'bg-gold/15 text-gold dark:text-goldLuminous'
                  : 'hover:bg-sand/50 dark:hover:bg-obsidianCard text-espresso dark:text-ivoryText'
              }`}
              aria-label="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -end-0.5 w-4 h-4 rounded-full bg-gold dark:bg-goldLuminous text-white dark:text-obsidian text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={openCart}
              className="relative flex items-center gap-1.5 sm:gap-2 bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian px-3 sm:px-3.5 py-2 rounded-full transition-colors duration-300 shadow-sm"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold">{totals.totalItems}</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="xl:hidden pb-3">
          <div className="flex items-center bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-full px-3.5 py-2 w-full focus-within:border-gold dark:focus-within:border-goldLuminous transition-colors duration-300">
            <Search className="w-4 h-4 text-taupe dark:text-stoneText shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={dict.search_placeholder}
              className="bg-transparent border-none outline-none text-sm w-full px-2 text-espresso dark:text-ivoryText placeholder:text-taupe/60 dark:placeholder:text-stoneText/60"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
