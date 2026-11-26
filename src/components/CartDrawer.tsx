'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, X, Trash2, Lock } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  FREE_SHIPPING_THRESHOLD,
  formatPrice,
  getProductById,
} from '@/data/products';

export function CartDrawer() {
  const {
    lang,
    dict,
    cart,
    isCartOpen,
    totals,
    closeCart,
    openCheckout,
    updateCartQty,
    removeCartItem,
    applyPromoCode,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoStatus, setPromoStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const progressPercent = Math.min(
    100,
    Math.round((totals.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.afterDiscount);

  const handlePromo = () => {
    const ok = applyPromoCode(promoInput);
    setPromoStatus(ok ? 'valid' : 'invalid');
  };

  return (
    <>
      {isCartOpen && (
        <div
          onClick={closeCart}
          className="fixed inset-0 z-50 bg-espresso/50 dark:bg-black/70 backdrop-blur-xs transition-opacity"
        />
      )}

      <aside
        className={`fixed top-0 end-0 z-50 h-full w-full max-w-md bg-white dark:bg-obsidianCard border-s border-sand dark:border-obsidianBorder shadow-2xl transform transition-all duration-300 flex flex-col ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full rtl:-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-sand dark:border-obsidianBorder flex items-center justify-between bg-cream/60 dark:bg-obsidian/80">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-gold dark:text-goldLuminous" />
            <h3 className="font-bold text-lg text-espresso dark:text-ivoryText">
              {dict.cart_title}
            </h3>
            <span className="text-xs font-bold bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian px-2.5 py-0.5 rounded-full">
              {totals.totalItems}
            </span>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-sand/50 dark:hover:bg-obsidian text-espresso dark:text-ivoryText transition-colors"
            aria-label="Close Cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-6 py-3 bg-[#F3EFE9] dark:bg-obsidian border-b border-sand dark:border-obsidianBorder text-xs transition-colors">
          <p className="font-semibold text-espresso dark:text-ivoryText mb-1.5">
            {remaining === 0 && totals.subtotal > 0
              ? lang === 'ar'
                ? '🎉 تهانينا! لقد حصلتِ على شحن مجاني'
                : '🎉 Congrats! You unlocked FREE shipping'
              : lang === 'ar'
              ? `أضيفي منتجات بقيمة ${formatPrice(remaining, lang)} للحصول على شحن مجاني`
              : `Add ${formatPrice(remaining, lang)} more to unlock FREE shipping`}
          </p>
          <div className="w-full h-2 bg-white dark:bg-obsidianCard rounded-full overflow-hidden">
            <div
              className="h-full bg-gold dark:bg-goldLuminous transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Items or Empty State */}
        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-cream dark:bg-obsidian flex items-center justify-center mb-4">
              <ShoppingBag className="w-8 h-8 text-taupe dark:text-stoneText" />
            </div>
            <h4 className="font-bold text-espresso dark:text-ivoryText mb-1">
              {dict.cart_empty_title}
            </h4>
            <p className="text-xs text-taupe dark:text-stoneText mb-5">{dict.cart_empty_desc}</p>
            <button
              onClick={closeCart}
              className="bg-espresso dark:bg-goldLuminous text-cream dark:text-obsidian px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-gold transition-colors"
            >
              {dict.cart_continue}
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.map((item) => {
                const p = getProductById(item.productId);
                if (!p) return null;
                const color = p.colors[item.colorIndex] || p.colors[0];
                const colorName = lang === 'ar' ? color.nameAr : color.nameEn;

                return (
                  <div
                    key={item.key}
                    className="flex gap-3.5 bg-cream/70 dark:bg-obsidian p-3 rounded-2xl border border-sand dark:border-obsidianBorder transition-colors"
                  >
                    <div className="relative w-20 h-24 rounded-xl overflow-hidden shrink-0 bg-white dark:bg-obsidianCard">
                      <Image
                        src={p.image}
                        alt={p.title[lang]}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-bold text-xs sm:text-sm text-espresso dark:text-ivoryText line-clamp-1">
                            {p.title[lang]}
                          </h4>
                          <p className="text-[11px] text-taupe dark:text-stoneText mt-0.5">
                            {colorName} • {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeCartItem(item.key)}
                          className="text-taupe/60 dark:text-stoneText/60 hover:text-red-600 dark:hover:text-red-400 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <span className="font-bold text-xs sm:text-sm text-gold dark:text-goldLuminous">
                          {formatPrice(p.price * item.qty, lang)}
                        </span>
                        <div className="flex items-center bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-full px-1.5 py-0.5 text-espresso dark:text-ivoryText">
                          <button
                            onClick={() => updateCartQty(item.key, -1)}
                            className="w-6 h-6 flex items-center justify-center font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-xs font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateCartQty(item.key, 1)}
                            className="w-6 h-6 flex items-center justify-center font-bold text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-sand dark:border-obsidianBorder bg-cream/60 dark:bg-obsidian/80 space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder={
                    lang === 'ar' ? 'كود الخصم (جربي HASNAA10)' : 'Promo code (Try HASNAA10)'
                  }
                  className="flex-1 bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-full px-4 py-2 text-xs font-medium text-espresso dark:text-ivoryText placeholder:text-taupe/60 dark:placeholder:text-stoneText/60 outline-none focus:border-gold dark:focus:border-goldLuminous uppercase transition-colors"
                />
                <button
                  onClick={handlePromo}
                  className="bg-espresso dark:bg-obsidianCard hover:bg-gold dark:hover:bg-goldLuminous text-cream dark:text-ivoryText dark:hover:text-obsidian border border-transparent dark:border-obsidianBorder text-xs font-bold px-4 py-2 rounded-full transition-colors"
                >
                  {dict.cart_apply_btn}
                </button>
              </div>

              {promoStatus === 'valid' && (
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {lang === 'ar'
                    ? '✓ تم تفعيل كود الخصم بنجاح (خصم 10%)'
                    : '✓ Promo code applied (10% OFF)'}
                </p>
              )}
              {promoStatus === 'invalid' && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                  {lang === 'ar' ? 'كود غير صحيح. جربي HASNAA10' : 'Invalid code. Try HASNAA10'}
                </p>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-taupe dark:text-stoneText">
                  <span>{dict.cart_subtotal}</span>
                  <span className="font-semibold text-espresso dark:text-ivoryText">
                    {formatPrice(totals.subtotal, lang)}
                  </span>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span>{dict.cart_discount}</span>
                    <span>-{formatPrice(totals.discount, lang)}</span>
                  </div>
                )}
                <div className="flex justify-between text-taupe dark:text-stoneText">
                  <span>{dict.cart_shipping}</span>
                  <span className="font-semibold text-espresso dark:text-ivoryText">
                    {totals.shipping === 0
                      ? dict.cart_free_shipping
                      : formatPrice(totals.shipping, lang)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-espresso dark:text-ivoryText pt-2 border-t border-sand dark:border-obsidianBorder">
                  <span>{dict.cart_total}</span>
                  <span className="text-gold dark:text-goldLuminous">
                    {formatPrice(totals.total, lang)}
                  </span>
                </div>
              </div>

              <button
                onClick={openCheckout}
                className="w-full bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold py-3.5 rounded-full shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>{dict.cart_checkout_btn}</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
