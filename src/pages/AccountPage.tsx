import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Button, GoldFrame } from '../components/BrandPrimitives';

export const AccountPage: React.FC = () => {
  const {
    lang,
    t,
    account,
    signIn,
    signOut,
    updateDefaultAddress,
    orders,
    wishlist,
    formatPrice,
    navigate,
  } = useStore();

  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [rgpd, setRgpd] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses'>('wishlist');
  const [addrForm, setAddrForm] = useState(account.defaultAddress);
  const [addrSaved, setAddrSaved] = useState(false);

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) {
      setError(
        lang === 'pt'
          ? 'Email inválido ou palavra-passe inferior a 6 caracteres.'
          : 'Invalid email or password shorter than 6 characters.'
      );
      return;
    }
    if (authMode === 'register' && !rgpd) {
      setError(
        lang === 'pt'
          ? 'Aceite a Política de Privacidade para criar conta.'
          : 'Please accept the Privacy Policy to create an account.'
      );
      return;
    }
    setError('');
    signIn(email, name);
  };

  const inputClass =
    'w-full bg-[#121111] border border-[#B38B3E]/35 focus:border-[#B38B3E] px-4 py-3 text-sm text-white outline-none rounded-[2px]';

  if (!account.signedIn) {
    return (
      <div className="bg-[#0A0A0A] min-h-screen pt-32 pb-24 px-4 sm:px-8">
        <div className="max-w-md mx-auto">
          <GoldFrame innerClassName="p-6 sm:p-10 bg-[#0A0A0A]">
            <h1 className="font-rocker text-3xl text-white text-center mb-6">
              {t.accountPage.title}
            </h1>

            <div className="grid grid-cols-2 border-b border-[#B38B3E]/30 mb-6 text-xs uppercase tracking-[0.12em]">
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className={`py-2.5 cursor-pointer ${
                  authMode === 'signin'
                    ? 'text-[#B38B3E] border-b border-[#B38B3E]'
                    : 'text-[#9D9E9E]'
                }`}
              >
                {t.accountPage.signInTab}
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`py-2.5 cursor-pointer ${
                  authMode === 'register'
                    ? 'text-[#B38B3E] border-b border-[#B38B3E]'
                    : 'text-[#9D9E9E]'
                }`}
              >
                {t.accountPage.registerTab}
              </button>
            </div>

            <form onSubmit={handleAuth} noValidate className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs text-[#9D9E9E] mb-1">
                    {t.checkout.fullName}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label className="block text-xs text-[#9D9E9E] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs text-[#9D9E9E] mb-1">
                  {lang === 'pt' ? 'Palavra-passe' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              {authMode === 'register' && (
                <label className="flex items-start gap-2.5 text-xs text-[#9D9E9E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rgpd}
                    onChange={(e) => setRgpd(e.target.checked)}
                    className="mt-0.5 accent-[#0F3D2E]"
                  />
                  <span>
                    {lang === 'pt'
                      ? 'Li e aceito a Política de Privacidade (RGPD).'
                      : 'I have read and accept the Privacy Policy (GDPR).'}
                  </span>
                </label>
              )}

              {error && (
                <p className="text-xs text-[#F4EFE3] border-l border-[#B38B3E] pl-3">{error}</p>
              )}

              <Button type="submit" variant="primary" className="w-full">
                {authMode === 'signin' ? t.accountPage.signInTab : t.accountPage.registerTab}
              </Button>
            </form>
          </GoldFrame>

          {/* Favoritos visíveis mesmo antes do login */}
          {wishlistProducts.length > 0 && (
            <div className="mt-14">
              <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3] mb-4">
                {t.accountPage.wishlistTab} ({wishlistProducts.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {wishlistProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#B38B3E]/35 pb-6 mb-8">
          <div>
            <p className="font-editorial italic text-lg text-[#B38B3E]">{account.email}</p>
            <h1 className="font-rocker text-4xl text-white">{account.name}</h1>
          </div>
          <Button variant="secondary" size="sm" onClick={signOut}>
            {t.accountPage.signOut}
          </Button>
        </div>

        <div className="flex gap-6 border-b border-[#B38B3E]/25 mb-10 text-xs uppercase tracking-[0.12em]">
          {(['orders', 'wishlist', 'addresses'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 cursor-pointer ${
                activeTab === tab
                  ? 'text-[#B38B3E] border-b border-[#B38B3E]'
                  : 'text-[#9D9E9E] hover:text-white'
              }`}
            >
              {tab === 'orders'
                ? `${t.accountPage.ordersTab} (${orders.length})`
                : tab === 'wishlist'
                ? `${t.accountPage.wishlistTab} (${wishlistProducts.length})`
                : t.accountPage.addressesTab}
            </button>
          ))}
        </div>

        {activeTab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <p className="text-sm text-[#9D9E9E]">{t.accountPage.emptyOrders}</p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-6 bg-[#121111] border border-[#B38B3E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-xs text-[#B38B3E] tabular-nums">
                        {order.id} · {order.date}
                      </p>
                      <p className="font-editorial text-xl text-[#F4EFE3] mt-1">
                        {order.status[lang]}
                      </p>
                      <p className="text-xs text-[#9D9E9E] mt-1">
                        {order.items.map((i) => `${i.quantity}× ${i.name}`).join(' · ')}
                      </p>
                    </div>
                    <span className="text-lg font-medium tabular-nums text-white">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="py-12">
                <p className="text-sm text-[#9D9E9E] mb-4">{t.accountPage.emptyWishlist}</p>
                <Button variant="primary" onClick={() => navigate('/loja')}>
                  {t.cart.exploreShop}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {wishlistProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'addresses' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateDefaultAddress(addrForm);
              setAddrSaved(true);
              window.setTimeout(() => setAddrSaved(false), 2500);
            }}
            className="max-w-lg p-6 bg-[#121111] border border-[#B38B3E]/30 space-y-4 text-sm"
          >
            <p className="font-editorial font-semibold text-xl text-[#F4EFE3]">
              {lang === 'pt' ? 'Morada de entrega predefinida' : 'Default delivery address'}
            </p>
            <div>
              <label className="block text-xs text-[#9D9E9E] mb-1">{t.checkout.address}</label>
              <input
                type="text"
                value={addrForm.street}
                onChange={(e) => setAddrForm({ ...addrForm, street: e.target.value })}
                placeholder={lang === 'pt' ? 'Rua, número e andar' : 'Street, number, floor'}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#9D9E9E] mb-1">
                  {t.checkout.postalCode}
                </label>
                <input
                  type="text"
                  value={addrForm.postalCode}
                  onChange={(e) => setAddrForm({ ...addrForm, postalCode: e.target.value })}
                  placeholder="1000-001"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs text-[#9D9E9E] mb-1">{t.checkout.city}</label>
                <input
                  type="text"
                  value={addrForm.city}
                  onChange={(e) => setAddrForm({ ...addrForm, city: e.target.value })}
                  placeholder="Lisboa"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#9D9E9E] mb-1">{t.checkout.phone}</label>
              <input
                type="tel"
                value={addrForm.phone}
                onChange={(e) => setAddrForm({ ...addrForm, phone: e.target.value })}
                placeholder="+351 9XX XXX XXX"
                className={inputClass}
              />
            </div>
            <div className="flex items-center gap-4 pt-1">
              <Button type="submit" variant="primary" size="sm">
                {lang === 'pt' ? 'Guardar morada' : 'Save address'}
              </Button>
              {addrSaved && (
                <span className="text-xs text-[#B38B3E]">
                  {lang === 'pt' ? 'Morada atualizada.' : 'Address updated.'}
                </span>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
