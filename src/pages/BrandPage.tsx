import React from 'react';
import { useStore } from '../context/StoreContext';
import { Divider, GoldFrame, SafeImage } from '../components/BrandPrimitives';
import { Logo } from '../components/Logo';

export const BrandPage: React.FC = () => {
  const { lang, t } = useStore();

  const sketches = [
    {
      title: lang === 'pt' ? 'Estudo I — Monograma L + V' : 'Study I — L + V Monogram',
      caption:
        lang === 'pt'
          ? 'Primeira exploração das duas cabeças a formar as iniciais em papel quadriculado.'
          : 'First squared-paper exploration of the two heads forming the initials.',
      svg: (
        <svg viewBox="0 0 160 120" className="w-full h-44" fill="none">
          <path
            d="M35 20 C24 18, 22 35, 25 58 C27 78, 30 96, 48 98 C66 100, 82 65, 96 32"
            stroke="#231F20"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M35 20 L20 26 L30 33 M96 32 C100 22, 114 22, 116 32 C117 39, 108 42, 102 48 C92 60, 84 82, 72 95"
            stroke="#231F20"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M25 58 C34 72, 46 84, 62 90"
            stroke="#0F3D2E"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
        </svg>
      ),
    },
    {
      title: lang === 'pt' ? 'Estudo II — Linha Contínua' : 'Study II — Continuous Line',
      caption:
        lang === 'pt'
          ? 'Ensaio de fluidez entre a curva inferior do "V" e as presas.'
          : 'Fluidity study connecting the lower curve of the "V" with the fangs.',
      svg: (
        <svg viewBox="0 0 160 120" className="w-full h-44" fill="none">
          <path
            d="M42 18 C36 45, 42 84, 78 96 C106 104, 120 70, 116 26"
            stroke="#231F20"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M42 18 C32 16, 26 24, 34 31 M116 26 C122 18, 130 24, 122 33"
            stroke="#231F20"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M52 38 C56 64, 68 82, 82 88"
            stroke="#B38B3E"
            strokeWidth="1.3"
          />
        </svg>
      ),
    },
    {
      title: lang === 'pt' ? 'Estudo III — Equilíbrio Duplo' : 'Study III — Dual Balance',
      caption:
        lang === 'pt'
          ? 'Definição do ângulo de perfil esquerdo e da cabeça frontal simétrica.'
          : 'Establishing the left profile angle alongside the symmetrical front head.',
      svg: (
        <svg viewBox="0 0 160 120" className="w-full h-44" fill="none">
          <path
            d="M48 26 C38 24, 30 28, 26 34 L36 37 C42 54, 48 86, 78 96 C66 80, 62 56, 62 34 Z"
            stroke="#231F20"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M84 22 C76 22, 74 34, 82 40 C86 58, 82 78, 70 92 C86 84, 98 64, 96 40 C104 34, 102 22, 92 22 Z"
            stroke="#231F20"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  const placeholders =
    lang === 'pt'
      ? [
          ['[PREÇOS FINAIS]', 'Atualizar `priceEur` em src/data/products.ts com PVP finais (IVA incluído).'],
          ['[FOTOGRAFIAS DE COLEÇÃO]', 'Substituir caminhos `/src/assets/images/*` em src/data/products.ts pelas sessões finais em WebP/AVIF.'],
          ['[MORADA & PONTOS DE VENDA]', 'Preencher morada física do atelier e stockists em Footer.tsx e ContactPage.tsx.'],
          ['[RAZÃO SOCIAL & NIF]', 'Inserir denominação legal, NIF e conservatória em Footer.tsx e LegalPages.tsx.'],
          ['[GATEWAY DE PAGAMENTO]', 'Ligar chaves Stripe / SIBS (MB WAY & Multibanco) ou Shopify Storefront API no CheckoutPage.tsx.'],
        ]
      : [
          ['[FINAL PRICING]', 'Update `priceEur` in src/data/products.ts with final retail EUR prices (VAT incl.).'],
          ['[CAMPAIGN IMAGERY]', 'Swap `/src/assets/images/*` paths in src/data/products.ts with final WebP/AVIF photography.'],
          ['[ATELIER ADDRESS & STOCKISTS]', 'Populate physical address and stockists in Footer.tsx and ContactPage.tsx.'],
          ['[LEGAL ENTITY & VAT ID]', 'Fill company registration name and NIF in Footer.tsx and LegalPages.tsx.'],
          ['[PAYMENT GATEWAY]', 'Connect Stripe / SIBS (MB WAY & Multibanco) or Shopify Storefront API in CheckoutPage.tsx.'],
        ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-28">
      {/* Cabeçalho A Marca */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-20">
        <p className="font-editorial italic text-lg text-[#B38B3E]">ROCK &amp; ELEGANCE</p>
        <h1 className="mt-2 font-rocker text-4xl sm:text-6xl text-white">{t.brandPage.title}</h1>
        <p className="mt-4 font-editorial italic text-2xl text-[#F4EFE3]/90 max-w-2xl">
          {t.brandPage.subtitle}
        </p>
        <p className="mt-6 text-base text-[#9D9E9E] max-w-2xl leading-relaxed">
          {t.brandPage.intro}
        </p>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <GoldFrame innerClassName="overflow-hidden bg-[#121111]">
              <div className="aspect-[16/10]">
                <SafeImage
                  src="/src/assets/images/hero_lowvenom_campaign_1795782033980.jpg"
                  alt="LowVenom Atelier"
                  caption="[FOTO: Universo visual LowVenom]"
                  className="w-full h-full object-cover"
                />
              </div>
            </GoldFrame>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-rocker text-3xl text-white">{t.brandPage.dualityTitle}</h2>
            <p className="text-base text-[#F4EFE3]/85 leading-relaxed">
              {t.brandPage.dualityBody}
            </p>
            <Divider className="py-4" />
            <h3 className="font-editorial font-semibold text-2xl text-[#F4EFE3]">
              {t.brandPage.typographyTitle}
            </h3>
            <p className="text-sm text-[#9D9E9E] leading-relaxed">
              {t.brandPage.typographyBody}
            </p>
          </div>
        </div>
      </section>

      {/* Secção Creme: Esboços em papel quadriculado */}
      <section className="bg-[#F4EFE3] text-[#231F20] py-20 px-4 sm:px-8 border-y border-[#B38B3E]/40">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-2xl mb-12">
            <h2 className="font-rocker text-3xl sm:text-4xl text-[#231F20]">
              {t.brandPage.sketchesTitle}
            </h2>
            <p className="mt-3 text-base text-[#524C4A] leading-relaxed">
              {t.brandPage.sketchesBody}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sketches.map((sk) => (
              <div
                key={sk.title}
                className="border border-[#231F20]/20 p-5 bg-[#F4EFE3]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(35,31,32,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,31,32,0.06) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              >
                {sk.svg}
                <h3 className="mt-3 font-editorial font-semibold text-xl text-[#231F20]">
                  {sk.title}
                </h3>
                <p className="mt-1 text-xs text-[#524C4A]">{sk.caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secção Escura: Demonstração do componente <Logo /> & Placeholders */}
      <section className="bg-[#0A0A0A] py-20 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto space-y-16">
          <div>
            <h2 className="font-rocker text-3xl text-white">{t.brandPage.manualTitle}</h2>
            <p className="mt-3 text-sm sm:text-base text-[#9D9E9E] max-w-2xl">
              {t.brandPage.manualBody}
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-8 bg-[#0A0A0A] border border-[#B38B3E]/40 flex flex-col items-center justify-center gap-4">
                <Logo variant="horizontal" tone="light" className="text-[16px]" />
                <span className="text-[11px] text-[#9D9E9E] uppercase tracking-widest text-center">
                  Horizontal · Light (Fundo Escuro)
                </span>
              </div>

              <div className="p-8 bg-[#F4EFE3] border border-[#B38B3E]/40 flex flex-col items-center justify-center gap-4">
                <Logo variant="vertical" tone="color" className="text-[15px]" />
                <span className="text-[11px] text-[#524C4A] uppercase tracking-widest text-center">
                  Vertical · Color (Fundo Creme)
                </span>
              </div>

              <div className="p-8 bg-[#0F3D2E] border border-[#B38B3E]/40 flex flex-col items-center justify-center gap-4">
                <Logo variant="horizontal" tone="mono-white" className="text-[16px]" />
                <span className="text-[11px] text-[#F4EFE3]/80 uppercase tracking-widest text-center">
                  Mono Branco · Sobre Verde
                </span>
              </div>

              <div className="p-8 bg-[#121111] border border-[#B38B3E]/40 flex flex-col items-center justify-center gap-4">
                <Logo variant="horizontal" tone="mono-amber" className="text-[16px]" />
                <span className="text-[11px] text-[#9D9E9E] uppercase tracking-widest text-center">
                  Mono Âmbar · Exclusivo Merch
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-[#B38B3E]/30 pt-14">
            <h2 className="font-editorial font-semibold text-3xl text-[#F4EFE3]">
              {t.brandPage.placeholdersTitle}
            </h2>
            <p className="mt-2 text-sm text-[#9D9E9E] mb-8">{t.brandPage.placeholdersBody}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {placeholders.map(([key, desc]) => (
                <div
                  key={key}
                  className="p-4 bg-[#121111] border border-[#B38B3E]/25 flex flex-col gap-1"
                >
                  <span className="text-xs font-semibold tracking-wider text-[#B38B3E]">{key}</span>
                  <span className="text-xs text-[#F4EFE3]/85 leading-relaxed">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
