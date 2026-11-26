'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  X,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote,
  Zap,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPrice } from '@/data/products';

type PaymentMethod = 'card' | 'wallet' | 'cod';

export function CheckoutModal() {
  const {
    lang,
    dict,
    cart,
    totals,
    promoApplied,
    isCheckoutOpen,
    closeCheckout,
    clearCart,
    showToast,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [gov, setGov] = useState('القاهرة / Cairo');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [walletAccount, setWalletAccount] = useState('');
  const [processing, setProcessing] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    totalPaid: number;
    methodLabel: string;
  } | null>(null);

  if (!isCheckoutOpen) return null;

  const handleClose = () => {
    setStep(1);
    closeCheckout();
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleCardNumberChange = (val: string) => {
    const clean = val.replace(/\D/g, '').substring(0, 16);
    const formatted = clean.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleCardExpChange = (val: string) => {
    let clean = val.replace(/\D/g, '').substring(0, 4);
    if (clean.length >= 3) {
      clean = `${clean.substring(0, 2)}/${clean.substring(2)}`;
    }
    setCardExp(clean);
  };

  const handleProcessPayment = async () => {
    if (paymentMethod === 'card') {
      if (
        cardNumber.replace(/\s/g, '').length < 16 ||
        cardExp.length < 5 ||
        cardCvv.length < 3
      ) {
        showToast(
          lang === 'ar'
            ? 'يرجى إدخال بيانات البطاقة البنكية كاملة للمحاكاة'
            : 'Please enter complete card details to simulate payment',
          'error'
        );
        return;
      }
    } else if (paymentMethod === 'wallet' && !walletAccount.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال رقم المحفظة أو عنوان InstaPay'
          : 'Please enter wallet number or InstaPay address',
        'error'
      );
      return;
    }

    setProcessing(true);
    let orderNumber = `#HS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { fullname, phone, gov, city, address },
          items: cart,
          promoApplied,
          paymentMethod,
          total: totals.total,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.orderNumber) orderNumber = data.orderNumber;
      }
    } catch {
      // Fallback to local order number if offline
    }

    const methodLabels: Record<PaymentMethod, string> = {
      card: lang === 'ar' ? 'بطاقة بنكية (مدفوع أونلاين)' : 'Credit/Debit Card (Paid Online)',
      wallet: lang === 'ar' ? 'محفظة إلكترونية / InstaPay (مدفوع)' : 'Mobile Wallet / InstaPay (Paid)',
      cod: lang === 'ar' ? 'الدفع نقداً عند الاستلام' : 'Cash on Delivery (COD)',
    };

    setConfirmedOrder({
      orderNumber,
      totalPaid: totals.total,
      methodLabel: methodLabels[paymentMethod],
    });
    setProcessing(false);
    setStep(3);
  };

  const handleFinish = () => {
    clearCart();
    setStep(1);
    closeCheckout();
    showToast(
      lang === 'ar'
        ? 'تم تسجيل طلبكِ بنجاح! شكراً لثقتك في حسناء'
        : 'Order placed successfully! Thank you for choosing HASNAA'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/70 dark:bg-black/80 backdrop-blur-sm">
      <div className="bg-white dark:bg-obsidianCard rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-sand dark:border-obsidianBorder animate-fade-in max-h-[94vh] flex flex-col transition-colors duration-300">
        {/* Header */}
        <div className="px-6 py-4 bg-cream dark:bg-obsidian border-b border-sand dark:border-obsidianBorder flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gold dark:text-goldLuminous" />
            <h3 className="font-bold text-base sm:text-lg text-espresso dark:text-ivoryText">
              {dict.chk_header}
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-sand/50 dark:hover:bg-obsidianCard text-espresso dark:text-ivoryText"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper */}
        <div className="px-6 py-3 bg-white dark:bg-obsidianCard border-b border-sand dark:border-obsidianBorder flex items-center justify-between text-xs font-bold">
          {[
            { num: 1, label: dict.chk_step1 },
            { num: 2, label: dict.chk_step2 },
            { num: 3, label: dict.chk_step3 },
          ].map((s, idx) => (
            <div key={s.num} className="contents">
              <div
                className={`flex items-center gap-2 ${
                  s.num <= step
                    ? 'text-gold dark:text-goldLuminous'
                    : 'text-taupe/60 dark:text-stoneText/60'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    s.num <= step
                      ? 'bg-gold dark:bg-goldLuminous text-white dark:text-obsidian'
                      : 'bg-sand dark:bg-obsidian text-espresso dark:text-ivoryText'
                  }`}
                >
                  {s.num}
                </span>
                <span>{s.label}</span>
              </div>
              {idx < 2 && <div className="h-px flex-1 bg-sand dark:bg-obsidianBorder mx-3" />}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 flex-1">
          {step === 1 && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                    {dict.chk_name}
                  </label>
                  <input
                    type="text"
                    required
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    placeholder="مثال: سارة أحمد محمود"
                    className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText placeholder:text-taupe/50 dark:placeholder:text-stoneText/50 outline-none focus:border-gold dark:focus:border-goldLuminous transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                    {dict.chk_phone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010XXXXXXXX"
                    pattern="^01[0125][0-9]{8}$"
                    className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText placeholder:text-taupe/50 dark:placeholder:text-stoneText/50 outline-none focus:border-gold dark:focus:border-goldLuminous transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                    {dict.chk_gov}
                  </label>
                  <select
                    value={gov}
                    onChange={(e) => setGov(e.target.value)}
                    required
                    className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous transition-colors"
                  >
                    <option value="القاهرة / Cairo">القاهرة / Cairo</option>
                    <option value="الجيزة / Giza">الجيزة / Giza</option>
                    <option value="الإسكندرية / Alexandria">الإسكندرية / Alexandria</option>
                    <option value="كفر الشيخ / Kafr El-Sheikh">كفر الشيخ / Kafr El-Sheikh</option>
                    <option value="الدقهلية / Mansoura">الدقهلية / Mansoura</option>
                    <option value="الغربية / Tanta">الغربية / Tanta</option>
                    <option value="الشرقية / Zagazig">الشرقية / Zagazig</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                    {dict.chk_city}
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="مثال: مدينة نصر / دسوق / المعادي"
                    className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText placeholder:text-taupe/50 dark:placeholder:text-stoneText/50 outline-none focus:border-gold dark:focus:border-goldLuminous transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                  {dict.chk_address}
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="اسم الشارع، رقم العقار، الدور، علامة مميزة"
                  className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText placeholder:text-taupe/50 dark:placeholder:text-stoneText/50 outline-none focus:border-gold dark:focus:border-goldLuminous transition-colors"
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold px-8 py-3 rounded-full transition-colors flex items-center gap-2"
                >
                  <span>{dict.chk_next_payment}</span>
                  <ArrowLeft className="w-4 h-4 ltr:rotate-180" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { key: 'card' as const, label: dict.pay_card, Icon: CreditCard },
                  { key: 'wallet' as const, label: dict.pay_wallet, Icon: Smartphone },
                  { key: 'cod' as const, label: dict.pay_cod, Icon: Banknote },
                ].map(({ key, label, Icon }) => {
                  const active = paymentMethod === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPaymentMethod(key)}
                      className={`p-3 rounded-2xl flex flex-col items-center gap-1.5 text-center transition-all ${
                        active
                          ? 'border-2 border-gold dark:border-goldLuminous bg-cream/60 dark:bg-obsidian'
                          : 'border border-sand dark:border-obsidianBorder bg-white dark:bg-obsidianCard'
                      }`}
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          active
                            ? 'text-gold dark:text-goldLuminous'
                            : 'text-taupe dark:text-stoneText'
                        }`}
                      />
                      <span className="text-xs font-bold text-espresso dark:text-ivoryText">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-tr from-[#1A1817] via-[#2A2522] to-[#7A5E36] text-ivoryText border border-gold/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs tracking-[0.2em] uppercase text-goldLuminous font-bold">
                        HASNAA • CURATED ELEGANCE
                      </span>
                      <span className="font-serif italic font-bold text-lg">VISA / MC</span>
                    </div>
                    <p className="font-mono text-lg sm:text-xl tracking-widest mb-4" dir="ltr">
                      {cardNumber || '•••• •••• •••• ••••'}
                    </p>
                    <div className="flex justify-between items-end text-xs">
                      <div>
                        <span className="block text-ivoryText/60 text-[10px]">CARD HOLDER</span>
                        <span className="font-semibold uppercase">
                          {fullname || 'HASNAA CUSTOMER'}
                        </span>
                      </div>
                      <div>
                        <span className="block text-ivoryText/60 text-[10px]">EXPIRES</span>
                        <span className="font-mono font-semibold">{cardExp || 'MM/YY'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1">
                        {dict.card_num_label}
                      </label>
                      <input
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        placeholder="4532 •••• •••• 8890"
                        dir="ltr"
                        className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm font-mono text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1">
                          {dict.card_exp_label}
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardExp}
                          onChange={(e) => handleCardExpChange(e.target.value)}
                          placeholder="09/28"
                          dir="ltr"
                          className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm font-mono text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1">
                          CVV
                        </label>
                        <input
                          type="password"
                          maxLength={3}
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          dir="ltr"
                          className="w-full bg-cream dark:bg-obsidian border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm font-mono text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="space-y-4 bg-cream dark:bg-obsidian p-5 rounded-2xl border border-sand dark:border-obsidianBorder">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/15 text-gold dark:text-goldLuminous flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-espresso dark:text-ivoryText">
                        {dict.wallet_title}
                      </h4>
                      <p className="text-xs text-taupe dark:text-stoneText">{dict.wallet_desc}</p>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-espresso dark:text-ivoryText mb-1.5">
                      {dict.wallet_input_label}
                    </label>
                    <input
                      type="text"
                      value={walletAccount}
                      onChange={(e) => setWalletAccount(e.target.value)}
                      placeholder="010XXXXXXXX أو username@instapay"
                      dir="ltr"
                      className="w-full bg-white dark:bg-obsidianCard border border-sand dark:border-obsidianBorder rounded-xl px-4 py-2.5 text-sm text-espresso dark:text-ivoryText outline-none focus:border-gold dark:focus:border-goldLuminous"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="bg-cream dark:bg-obsidian p-5 rounded-2xl border border-sand dark:border-obsidianBorder space-y-2">
                  <h4 className="font-bold text-sm text-espresso dark:text-ivoryText">
                    {dict.cod_title}
                  </h4>
                  <p className="text-xs text-taupe dark:text-stoneText leading-relaxed">
                    {dict.cod_desc}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-sand dark:border-obsidianBorder flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-full border border-sand dark:border-obsidianBorder text-sm font-semibold text-espresso dark:text-ivoryText hover:bg-cream dark:hover:bg-obsidian transition-colors"
                >
                  {dict.chk_back}
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={handleProcessPayment}
                  className="flex-1 bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold py-3 px-6 rounded-full shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {processing
                      ? lang === 'ar'
                        ? 'جارٍ الاتصال ببوابة الدفع...'
                        : 'Processing secure payment...'
                      : lang === 'ar'
                      ? `ادفعي الآن (${formatPrice(totals.total, lang)})`
                      : `Pay Now (${formatPrice(totals.total, lang)})`}
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && confirmedOrder && (
            <div className="text-center py-4 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-gold dark:text-goldLuminous uppercase tracking-[0.16em]">
                  {dict.conf_eyebrow}
                </span>
                <h4 className="brand-serif text-2xl font-bold text-espresso dark:text-ivoryText">
                  {dict.conf_title}
                </h4>
                <p className="text-xs sm:text-sm text-taupe dark:text-stoneText">
                  {dict.conf_subtitle}
                </p>
              </div>

              <div className="bg-cream dark:bg-obsidian rounded-2xl p-5 border border-sand dark:border-obsidianBorder text-start space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between pb-2.5 border-b border-sand dark:border-obsidianBorder">
                  <span className="text-taupe dark:text-stoneText">{dict.conf_order_id}</span>
                  <span className="font-mono font-bold text-espresso dark:text-ivoryText">
                    {confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe dark:text-stoneText">{dict.conf_customer}</span>
                  <span className="font-semibold text-espresso dark:text-ivoryText">{fullname}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe dark:text-stoneText">{dict.conf_delivery}</span>
                  <span className="font-semibold text-espresso dark:text-ivoryText">
                    {gov} - {city}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-taupe dark:text-stoneText">{dict.conf_method}</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {confirmedOrder.methodLabel}
                  </span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-sand dark:border-obsidianBorder text-base font-bold">
                  <span className="text-espresso dark:text-ivoryText">{dict.conf_paid_total}</span>
                  <span className="text-gold dark:text-goldLuminous">
                    {formatPrice(confirmedOrder.totalPaid, lang)}
                  </span>
                </div>
              </div>

              <button
                onClick={handleFinish}
                className="w-full bg-espresso dark:bg-goldLuminous hover:bg-gold dark:hover:bg-ivoryText text-cream dark:text-obsidian font-bold py-3.5 rounded-full transition-colors"
              >
                {dict.conf_done_btn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
