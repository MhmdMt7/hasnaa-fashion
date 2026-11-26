'use client';

import { useMemo } from 'react';
import { SearchX } from 'lucide-react';
import { useStore, type SortOption } from '@/context/StoreContext';
import type { CategoryKey, Product } from '@/data/products';
import { ProductCard } from './ProductCard';

export function CatalogSection({ initialProducts }: { initialProducts: Product[] }) {
  const {
    lang,
    dict,
    category,
    sort,
    search,
    wishlistOnly,
    wishlist,
    selectCategory,
    setSort,
    resetFilters,
  } = useStore();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (wishlistOnly && !wishlist.includes(p.id)) return false;
      if (category !== 'all' && p.category !== category) return false;
      if (q) {
        const haystack = `${p.title.ar} ${p.title.en} ${p.desc.ar} ${p.desc.en}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sort === 'price_asc') return [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [initialProducts, wishlistOnly, wishlist, category, search, sort]);

  const pills: { key: 'all' | CategoryKey; label: string }[] = [
    { key: 'all', label: dict.cat_all },
    { key: 'casual', label: dict.cat_casual },
    { key: 'accessories', label: dict.cat_accessories },
    { key: 'bags_shoes', label: dict.cat_bags_shoes },
  ];

  return (
    <main id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gold dark:text-goldLuminous">
            {dict.catalog_eyebrow}
          </span>
          <h2 className="brand-serif text-2xl sm:text-3xl font-bold text-espresso dark:text-ivoryText mt-1 transition-colors">
            {dict.catalog_title}
          </h2>
        </div>
        <p className="text-sm text-taupe dark:text-stoneText font-medium transition-colors">
          {lang === 'ar'
            ? `عرض ${filtered.length} ${filtered.length === 1 ? 'منتج' : 'منتجات'}`
            : `Showing ${filtered.length} ${filtered.length === 1 ? 'piece' : 'pieces'}`}
        </p>
      </div>

      {/* Category Pills & Sorting Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-sand dark:border-obsidianBorder transition-colors">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {pills.map((pill) => {
            const active = category === pill.key && !wishlistOnly;
            return (
              <button
                key={pill.key}
                onClick={() => selectCategory(pill.key)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                  active
                    ? 'bg-espresso text-cream dark:bg-goldLuminous dark:text-obsidian shadow-sm'
                    : 'bg-white dark:bg-obsidianCard text-espresso dark:text-ivoryText border border-sand dark:border-obsidianBorder hover:border-gold dark:hover:border-goldLuminous'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 self-start lg:self-auto">
          <label
            htmlFor="sort-select"
            className="text-xs sm:text-sm font-semibold text-taupe dark:text-stoneText whitespace-nowrap"
          >
            {dict.sort_label}
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-full px-4 py-2 text-sm font-medium text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous cursor-pointer transition-colors duration-300"
          >
            <option value="featured">{dict.sort_featured}</option>
            <option value="price_asc">{dict.sort_price_asc}</option>
            <option value="price_desc">{dict.sort_price_desc}</option>
          </select>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-obsidianCard rounded-3xl border border-sand dark:border-obsidianBorder transition-colors duration-300">
          <div className="w-16 h-16 rounded-full bg-cream dark:bg-obsidian mx-auto flex items-center justify-center mb-4">
            <SearchX className="w-8 h-8 text-gold dark:text-goldLuminous" />
          </div>
          <h3 className="text-lg font-bold text-espresso dark:text-ivoryText mb-1">
            {dict.empty_title}
          </h3>
          <p className="text-sm text-taupe dark:text-stoneText mb-5">{dict.empty_subtitle}</p>
          <button
            onClick={resetFilters}
            className="bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gold transition-colors"
          >
            {dict.empty_reset}
          </button>
        </div>
      )}
    </main>
  );
}
