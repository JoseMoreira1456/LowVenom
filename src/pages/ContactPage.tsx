import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Button, GoldFrame } from '../components/BrandPrimitives';

export const ContactPage: React.FC = () => {
  const { lang, t, navigate } = useStore();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', hp: '' });
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.hp.trim() !== '') {
      setSent(true);
      return;
    }
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.message.trim()) {
      setError(
        lang === 'pt'
          ? 'Preencha o nome, email válido e mensagem.'
          : 'Please fill in your name, a valid email, and your message.'
      );
      return;
    }
    if (!consent) {
      setError(
        lang === 'pt'
          ? 'Aceite a política de privacidade para enviar.'
          : 'Please accept the privacy policy before sending.'
      );
      return;
    }
    setError('');
    setSent(true);
  };

  const inputClass =
    'w-full bg-[#121111] border border-[#B38B3E]/35 focus:border-[#B38B3E] px-4 py-3 text-sm text-white placeholder:text-[#9D9E9E] outline-none rounded-[2px]';

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28 pb-24 px-4 sm:px-8">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Informação de contacto */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="font-editorial italic text-lg text-[#B38B3E]">ROCK &amp; ELEGANCE</p>
            <h1 className="mt-1 font-rocker text-4xl sm:text-5xl text-white">
              {t.contactPage.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#9D9E9E] leading-relaxed">
              {t.contactPage.subtitle}
            </p>
          </div>

          <div className="space-y-6 border-t border-[#B38B3E]/30 pt-6 text-sm">
            <div>
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#9D9E9E]">
                {t.contactPage.emailLabel}
              </h2>
              <a
                href="mailto:geral@lowvenom.pt"
                className="mt-1 inline-block font-editorial text-2xl text-[#F4EFE3] hover:text-[#B38B3E] transition-colors"
              >
                geral@lowvenom.pt
              </a>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#9D9E9E]">
                {t.contactPage.addressLabel}
              </h2>
              <p className="mt-1 text-[#F4EFE3]/90">{t.contactPage.addressPlaceholder}</p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#9D9E9E]">
                {t.contactPage.hoursLabel}
              </h2>
              <p className="mt-1 text-[#F4EFE3]/90">{t.contactPage.hoursPlaceholder}</p>
            </div>

            <div>
              <h2 className="text-xs uppercase tracking-[0.12em] text-[#9D9E9E]">Redes Sociais</h2>
              <div className="mt-2 flex gap-4 text-sm text-[#F4EFE3]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B38B3E] underline underline-offset-4 decoration-[#B38B3E]/50"
                >
                  Instagram [@lowvenom]
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#B38B3E] underline underline-offset-4 decoration-[#B38B3E]/50"
                >
                  TikTok [@lowvenom]
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Formulário */}
        <div className="lg:col-span-7">
          <GoldFrame innerClassName="p-6 sm:p-10 bg-[#0A0A0A]">
            <h2 className="font-editorial font-semibold text-2xl text-[#F4EFE3] mb-6">
              {t.contactPage.formTitle}
            </h2>

            {sent ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-10 h-10 mx-auto border border-[#B38B3E] bg-[#0F3D2E] flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="font-editorial italic text-xl text-[#F4EFE3]">
                  {t.contactPage.sent}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="sr-only" aria-hidden="true">
                  <input
                    type="text"
                    tabIndex={-1}
                    value={form.hp}
                    onChange={(e) => setForm({ ...form, hp: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.contactPage.name}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#9D9E9E] mb-1.5">
                      {t.contactPage.email}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#9D9E9E] mb-1.5">
                    {t.contactPage.subject}
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#9D9E9E] mb-1.5">
                    {t.contactPage.message}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <label className="flex items-start gap-3 text-xs text-[#9D9E9E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#0F3D2E]"
                  />
                  <span>
                    {t.contactPage.consent}{' '}
                    <button
                      type="button"
                      onClick={() => navigate('/legal/privacidade')}
                      className="text-[#F4EFE3] underline underline-offset-2 cursor-pointer"
                    >
                      RGPD
                    </button>
                  </span>
                </label>

                {error && (
                  <p className="text-xs text-[#F4EFE3] border-l border-[#B38B3E] pl-3">{error}</p>
                )}

                <Button type="submit" variant="primary">
                  {t.contactPage.send}
                </Button>
              </form>
            )}
          </GoldFrame>
        </div>
      </div>
    </div>
  );
};
