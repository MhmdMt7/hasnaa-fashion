'use client';

import { useStore } from '@/context/StoreContext';

export function ToastContainer() {
  const { toasts } = useStore();

  return (
    <div
      id="toast-container"
      className="fixed bottom-5 start-5 z-[100] flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((t) => {
        const bgClass =
          t.type === 'error'
            ? 'bg-red-700 text-white border-red-600'
            : 'bg-espresso dark:bg-obsidianCard text-cream dark:text-ivoryText border-sand/20 dark:border-goldLuminous/30';

        return (
          <div
            key={t.id}
            className={`${bgClass} px-4 py-3 rounded-2xl shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 animate-fade-in pointer-events-auto border transition-colors`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                t.type === 'error' ? 'bg-red-300' : 'bg-gold dark:bg-goldLuminous'
              }`}
            />
            <span>{t.message}</span>
          </div>
        );
      })}
    </div>
  );
}
