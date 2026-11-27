import React, { useEffect, useState } from 'react';
import { Check, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { Button, GoldFrame } from '../components/BrandPrimitives';
import { OrderRecord } from '../types';
import { trackEvent } from '../utils/analytics';

export const CheckoutPage: React.FC = () => {
  const {
    lang,
    t,
    cart,
    cartSubtotal,
    clearCart,
    navigate,
    addOrder,
    account,
    formatPrice,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [form, setForm] = useState({
    fullName: account.name || '',
    email: account.email || '',
    phone: account.defaultAddress.phone || '',
    address: account.defaultAddress.street || '',
    postalCode: account.defaultAddress.postalCode || '',
    city: account.defaultAddress.city || '',
    country: 'Portugal',
  });

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'mbway' | 'multibanco' | 'card' | 'paypal'>(
    'mbway'
  );
  const [mbwayPhone, setMbwayPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (cart.length > 0) {
      trackEvent('begin_checkout', { value: cartSubtotal, items: cart.length });
    }
  }, [cart.length, cartSubtotal]);

  const baseShipping = cartSubtotal >= 250 ? 0 : 12;
  const shippingCost = shippingMethod === 'express' ? 18 : baseShipping;
  const total = cartSubtotal + shippingCost;

  const validateStep1 = () => {
    if (
      !form.fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ||
      !form.address.trim() ||
      !form.postalCode.trim() ||
      !form.city.trim()
    ) {
      setError(
        lang === 'pt'
          ? 'Preencha todos os campos obrigatórios de entrega e um email válido.'
          : 'Please complete all required delivery fields and provide a valid email.'
      );
      return false;
    }
    setError('');
    return true;
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'mbway' && mbwayPhone.trim().length < 9 && form.phone.trim().length < 9) {
      setError(
        lang === 'pt'
          ? 'Indique o número de telemóvel associado ao MB WAY.'
          : 'Please enter the phone number linked to MB WAY.'
      );
      return;
    }

    const order: OrderRecord = {
      id: `LV-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      items: cart.map((item) => {
        const p = PRODUCTS.find((prod) => prod.id === item.productId)!;
        const col = p.colors.find((c) => c.id === item.colorId);
        return {
          name: p.name[lang],
          size: item.size,
          color: col?.name[lang] || item.colorId,
          quantity: item.quantity,
          unitPrice: p.priceEur,
        };
      }),
      subtotal: cartSubtotal,
      shipping: shippingCost,
      total,
      paymentMethod: t.checkout.paymentMethods[paymentMethod],
      status: {
        pt: 'Confirmada · Em preparação no atelier',
        en: 'Confirmed · Preparing in atelier',
      },
      shippingAddress: {
        fullName: form.fullName,
        address: form.address,
        city: form.city,
        postalCode: form.postalCode,
        country: form.country,
      },
    };

    addOrder(order);
    trackEvent('purchase', { transaction_id: order.id, value: total, currency: 'EUR' });
    clearCart();
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-[#0A0A0A] min-h-screen pt-32 pb-24 px-4 sm:px-8">
        <div className="max-w-2xl mx-auto">
          <GoldFrame innerClassName="p-8 sm:p-12 bg-[#0A0A0A] text-center">
            <div className="w-12 h-12 mx-auto mb-6 border border-[#B38B3E] flex items-center justify-center bg-[#0F3D2E]">
              <Check className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-rocker text-3xl sm:text-4xl text-white">
              {t.checkout.confirmedTitle}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#F4EFE3]/90 leading-relaxed">
              {t.checkout.confirmedBody}
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.14em] text-[#9D9E9E]">
              {t.checkout.orderRef}:{' '}
              <span className="text-[#B38B3E] font-medium tabular-nums">{confirmedOrder.id}</span>
            </p>

            <div className="mt-8 border-t border-[#B38B3E]/30 pt-6 text-left text-xs space-y-2">
              {confirmedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-[#F4EFE3]">
                  <span>
                    {item.quantity}× {item.name} ({item.size})
                  </span>
                  <span className="tabular-nums">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-3 border-t border-[#B38B3E]/20 text-sm font-semibold text-white">
                <span>{t.cart.total}</span>
                <span className="tabular-nums">{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>

            <Button variant="primary" className="mt-8" onClick={() => navigate('/')}>
              {t.checkout.backHome}
            </Button>
          </GoldFrame>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-[#0A0A0A] min-h-screen pt-32 pb-24 px-4 sm:px-8 text-center">
        <h1 className="font-editorial text-3xl text-[#F4EFE3] mb-4">{t.cart.emptyTitle}</h1>
        <Button variant="primary" onClick={() => navigate('/loja')}>
          {t.cart.exploreShop}
        </Button>
      </div>
    );
  }

  const inputClass =
    'w-full bg-[#121111] border border-[#B38B3E]/35 focus:border-[#B38B3E] px-3.5 py-2.5 text-sm text-white placeholder:text-[#9D9E9E] outline-none rounded-[2px]';

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-rocker text-3xl sm:text-4xl text-white mb-6">{t.checkout.title}</h1>

        {/* Indicador de passos */}
        <ol className="flex items-center gap-4 sm:gap-8 border-b border-[#B38B3E]/30 pb-4 mb-10 text-xs uppercase tracking-[0.12em]">
          {t.checkout.steps.map((label, idx) => {
            const num = (idx + 1) as 1 | 2 | 3;
            const active = step === num;
            const done = step > num;
            return (
              <li
                key={label}
                className={`flex items-center gap-2 ${
                  active ? 'text-[#B38B3E]' : done ? 'text-[#F4EFE3]' : 'text-[#9D9E9E]'
                }`}
              >
                <span className="tabular-nums">0{num}.</span>
                <span>{label}</span>
              </li>
            );
          })}
        </ol>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Formulário passo-a-passo */}
          <form onSubmit={handleConfirmOrder} className="lg:col-span-7 space-y-6">
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3]">
                  {t.checkout.step1Title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.checkout.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">{t.checkout.email}</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">{t.checkout.phone}</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.checkout.address}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.checkout.postalCode}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="1000-001"
                      value={form.postalCode}
                      onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">{t.checkout.city}</label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                {error && <p className="text-xs text-[#F4EFE3] border-l border-[#B38B3E] pl-3">{error}</p>}

                <Button
                  type="button"
                  variant="primary"
                  onClick={() => {
                    if (validateStep1()) setStep(2);
                  }}
                >
                  {t.checkout.continue}
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3]">
                  {t.checkout.step2Title}
                </h2>
                <label className="flex items-center justify-between p-4 border border-[#B38B3E]/40 bg-[#121111] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="accent-[#0F3D2E]"
                    />
                    <span className="text-sm text-[#F4EFE3]">{t.checkout.shippingStandard}</span>
                  </div>
                  <span className="text-sm tabular-nums">
                    {baseShipping === 0 ? t.cart.shippingFree : formatPrice(baseShipping)}
                  </span>
                </label>

                <label className="flex items-center justify-between p-4 border border-[#B38B3E]/40 bg-[#121111] cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="accent-[#0F3D2E]"
                    />
                    <span className="text-sm text-[#F4EFE3]">{t.checkout.shippingExpress}</span>
                  </div>
                  <span className="text-sm tabular-nums">{formatPrice(18)}</span>
                </label>

                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                    {t.checkout.back}
                  </Button>
                  <Button type="button" variant="primary" onClick={() => setStep(3)}>
                    {t.checkout.continue}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3]">
                  {t.checkout.step3Title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['mbway', 'multibanco', 'card', 'paypal'] as const).map((method) => (
                    <label
                      key={method}
                      className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${
                        paymentMethod === method
                          ? 'border-[#B38B3E] bg-[#0F3D2E]/35'
                          : 'border-[#B38B3E]/25 bg-[#121111]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="accent-[#0F3D2E]"
                      />
                      <span className="text-sm text-[#F4EFE3]">
                        {t.checkout.paymentMethods[method]}
                      </span>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'mbway' && (
                  <div className="pt-2">
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.checkout.mbwayPhone}
                    </label>
                    <input
                      type="tel"
                      placeholder="+351 9XX XXX XXX"
                      value={mbwayPhone || form.phone}
                      onChange={(e) => setMbwayPhone(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                )}

                <p className="text-xs text-[#9D9E9E] flex items-center gap-2 pt-2">
                  <Lock className="w-3.5 h-3.5 text-[#B38B3E] shrink-0" />
                  <span>{t.checkout.integrationNote}</span>
                </p>

                {error && <p className="text-xs text-[#F4EFE3] border-l border-[#B38B3E] pl-3">{error}</p>}

                <div className="flex gap-3 pt-2">
                  <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                    {t.checkout.back}
                  </Button>
                  <Button type="submit" variant="primary">
                    {t.checkout.placeOrder}
                  </Button>
                </div>
              </div>
            )}
          </form>

          {/* Resumo da encomenda */}
          <aside className="lg:col-span-5">
            <GoldFrame innerClassName="p-6 bg-[#121111]">
              <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3] mb-4">
                {t.checkout.summaryTitle}
              </h2>
              <ul className="divide-y divide-[#B38B3E]/20 text-sm">
                {cart.map((item) => {
                  const p = PRODUCTS.find((prod) => prod.id === item.productId);
                  if (!p) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.size}-${item.colorId}`}
                      className="py-3 flex justify-between gap-3"
                    >
                      <span className="text-[#F4EFE3]">
                        {item.quantity}× {p.name[lang]} ({item.size})
                      </span>
                      <span className="tabular-nums shrink-0">
                        {formatPrice(p.priceEur * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4 pt-4 border-t border-[#B38B3E]/30 space-y-2 text-xs text-[#9D9E9E]">
                <div className="flex justify-between">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums text-[#F4EFE3]">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.cart.shippingLabel}</span>
                  <span className="tabular-nums text-[#F4EFE3]">
                    {shippingCost === 0 ? t.cart.shippingFree : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-white pt-2 border-t border-[#B38B3E]/25">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatPrice(total)}</span>
                </div>
              </div>
            </GoldFrame>
          </aside>
        </div>
      </div>
    </div>
  );
};
