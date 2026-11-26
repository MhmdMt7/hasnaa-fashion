'use client';

import Image from 'next/image';
import { ArrowUpLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/data/products';

export function HeroSection() {
  const { lang, dict, selectCategory } = useStore();

  const handleAccessoriesClick = () => {
    selectCategory('accessories');
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden border-b border-sand dark:border-obsidianBorder bg-gradient-to-b from-[#F3EFE9] to-cream dark:from-[#171513] dark:to-obsidian transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Hero Text Content */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-center lg:text-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder text-xs font-semibold text-gold dark:text-goldLuminous shadow-xs transition-colors duration-300">
              <span className="w-2 h-2 rounded-full bg-gold dark:bg-goldLuminous animate-pulse" />
              <span>{dict.hero_badge}</span>
            </div>

            <h1 className="brand-serif text-3xl sm:text-5xl lg:text-[54px] font-bold text-espresso dark:text-ivoryText leading-[1.2] tracking-tight transition-colors">
              {dict.hero_title}
            </h1>

            <p className="text-taupe dark:text-stoneText text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed transition-colors">
              {dict.hero_subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#catalog-section"
                className="inline-flex items-center gap-2 bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300"
              >
                <span>{dict.hero_cta_primary}</span>
                <ArrowUpLeft className="w-4 h-4 rtl:rotate-0 ltr:rotate-90" />
              </a>
              <button
                onClick={handleAccessoriesClick}
                className="inline-flex items-center gap-2 bg-white dark:bg-obsidianCard hover:bg-sand/40 dark:hover:bg-obsidianBorder text-espresso dark:text-ivoryText border border-sand dark:border-obsidianBorder font-semibold px-6 py-3.5 rounded-full transition-all duration-300"
              >
                <span>{dict.hero_cta_secondary}</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-sand/80 dark:border-obsidianBorder max-w-lg mx-auto lg:mx-0 text-xs sm:text-sm transition-colors">
              <div className="flex flex-col sm:flex-row items-center gap-2 text-taupe dark:text-stoneText">
                <ShieldCheck className="w-5 h-5 text-gold dark:text-goldLuminous shrink-0" />
                <span>{dict.trust_payment}</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-2 text-taupe dark:text-stoneText">
                <Truck className="w-5 h-5 text-gold dark:text-goldLuminous shrink-0" />
                <span>{dict.trust_shipping}</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-2 text-taupe dark:text-stoneText">
                <RefreshCw className="w-5 h-5 text-gold dark:text-goldLuminous shrink-0" />
                <span>{dict.trust_return}</span>
              </div>
            </div>
          </div>

          {/* Hero Editorial Visual Collage */}
          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 relative rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-sand dark:bg-obsidianCard border border-sand/50 dark:border-obsidianBorder">
                <Image
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"
                  alt="HASNAA Fashion Editorial"
                  fill
                  priority
                  sizes="(max-width: 1024px) 60vw, 30vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 inset-x-4 bg-white/95 dark:bg-obsidianCard/95 backdrop-blur-md p-3.5 rounded-2xl shadow-sm border border-sand/60 dark:border-obsidianBorder flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-xs text-gold dark:text-goldLuminous font-bold">
                      {dict.hero_card_tag}
                    </p>
                    <p className="text-sm font-bold text-espresso dark:text-ivoryText">
                      {dict.hero_card_title}
                    </p>
                  </div>
                  <span className="text-xs font-bold bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian px-2.5 py-1 rounded-full">
                    {formatPrice(1250, lang)}
                  </span>
                </div>
              </div>

              <div className="col-span-5 space-y-4">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-square bg-sand dark:bg-obsidianCard border border-sand/50 dark:border-obsidianBorder relative">
                  <Image
                    src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
                    alt="HASNAA Leather Bag"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[4/5] bg-sand dark:bg-obsidianCard border border-sand/50 dark:border-obsidianBorder relative">
                  <Image
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80"
                    alt="HASNAA Accessories"
                    fill
                    sizes="(max-width: 1024px) 40vw, 20vw"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 end-3 bg-espresso/90 dark:bg-obsidianCard/90 text-cream dark:text-goldLuminous border border-transparent dark:border-goldLuminous/30 text-[11px] font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                    {dict.hero_gold_plated}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
