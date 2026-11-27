import React from 'react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { lang, setLang, t, navigate } = useStore();

  const linkClass =
    'text-sm text-[#9D9E9E] hover:text-[#F4EFE3] transition-colors py-1 inline-block text-left cursor-pointer';

  return (
    <footer className="relative bg-[#0A0A0A] text-white border-t border-[#B38B3E]/60 overflow-hidden">
      {/* Marca de água discreta do símbolo no segundo plano do rodapé */}
      <div
        className="pointer-events-none absolute -right-12 -bottom-12 opacity-[0.07]"
        aria-hidden="true"
      >
        <Logo variant="symbol" isWatermark className="w-80 h-96" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Coluna Marca & Logo Completo */}
          <div className="lg:col-span-4 flex flex-col items-start gap-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              aria-label="LowVenom"
            >
              <Logo variant="horizontal" tone="light" className="text-[16px]" />
            </a>
            <p className="font-editorial italic text-lg text-[#F4EFE3]/90 max-w-xs leading-relaxed">
              {t.manifesto.quote}
            </p>
            <p className="text-xs text-[#9D9E9E] leading-relaxed">
              <a
                href="mailto:geral@lowvenom.pt"
                className="text-[#F4EFE3] hover:text-[#B38B3E] transition-colors underline underline-offset-4 decoration-[#B38B3E]/50"
              >
                geral@lowvenom.pt
              </a>
              <br />
              <span>[MORADA ATELIER / PONTO DE VENDA — PLACEHOLDER]</span>
            </p>
          </div>

          {/* Coluna Loja */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <h3 className="font-editorial italic text-base text-[#F4EFE3] tracking-wide mb-2">
              {t.footer.colShop}
            </h3>
            <button type="button" onClick={() => navigate('/loja')} className={linkClass}>
              {t.shop.allCategories}
            </button>
            <button type="button" onClick={() => navigate('/colecoes')} className={linkClass}>
              {t.nav.collections}
            </button>
            <button type="button" onClick={() => navigate('/lookbook')} className={linkClass}>
              {t.nav.lookbook}
            </button>
            <button type="button" onClick={() => navigate('/conta')} className={linkClass}>
              {t.nav.account}
            </button>
          </div>

          {/* Coluna A Marca */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            <h3 className="font-editorial italic text-base text-[#F4EFE3] tracking-wide mb-2">
              {t.footer.colBrand}
            </h3>
            <button type="button" onClick={() => navigate('/a-marca')} className={linkClass}>
              {t.nav.brand}
            </button>
            <button type="button" onClick={() => navigate('/contactos')} className={linkClass}>
              {t.nav.contact}
            </button>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Instagram [@lowvenom]
            </a>
          </div>

          {/* Coluna Apoio & Legal */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <h3 className="font-editorial italic text-base text-[#F4EFE3] tracking-wide mb-2">
              {t.footer.colLegal}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5">
              <button
                type="button"
                onClick={() => navigate('/legal/termos')}
                className={linkClass}
              >
                {lang === 'pt' ? 'Termos e Condições' : 'Terms & Conditions'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/legal/privacidade')}
                className={linkClass}
              >
                {lang === 'pt' ? 'Privacidade (RGPD)' : 'Privacy Policy (GDPR)'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/legal/cookies')}
                className={linkClass}
              >
                {lang === 'pt' ? 'Política de Cookies' : 'Cookie Policy'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/legal/envios')}
                className={linkClass}
              >
                {lang === 'pt' ? 'Envios e Devoluções' : 'Shipping & Returns'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/legal/ral')}
                className={linkClass}
              >
                {t.footer.ral}
              </button>
              <a
                href="https://www.livroreclamacoes.pt/Inicio/"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#F4EFE3] hover:text-[#B38B3E] transition-colors py-1 underline underline-offset-4 decoration-[#B38B3E]/50"
              >
                {t.footer.complaintsBook}
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#B38B3E]/20">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-[#9D9E9E] mb-2">
                {t.footer.payments}
              </span>
              <p className="text-xs text-[#F4EFE3]/85 tracking-wide">
                MB WAY · Multibanco · Visa · Mastercard · PayPal
              </p>
            </div>
          </div>
        </div>

        {/* Barra inferior de rodapé */}
        <div className="mt-14 pt-6 border-t border-[#B38B3E]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9D9E9E]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} LowVenom. {t.footer.rights}</span>
            <span aria-hidden="true">·</span>
            <span>[RAZÃO SOCIAL &amp; NIF — PLACEHOLDER]</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`cursor-pointer transition-colors ${
                lang === 'pt' ? 'text-[#F4EFE3] font-medium' : 'hover:text-white'
              }`}
            >
              PT-PT
            </button>
            <span aria-hidden="true" className="text-[#B38B3E]/50">
              /
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`cursor-pointer transition-colors ${
                lang === 'en' ? 'text-[#F4EFE3] font-medium' : 'hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
