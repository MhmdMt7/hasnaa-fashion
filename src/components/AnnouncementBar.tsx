'use client';

import { Sparkles } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function AnnouncementBar() {
  const { dict } = useStore();

  return (
    <div className="bg-espresso dark:bg-obsidianCard text-cream dark:text-ivoryText border-b border-transparent dark:border-obsidianBorder text-xs sm:text-sm py-2.5 px-4 text-center tracking-wide transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-gold dark:text-goldLuminous shrink-0" />
        <span className="font-medium">{dict.announcement}</span>
      </div>
    </div>
  );
}
