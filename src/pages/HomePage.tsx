import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_FRAMES, PRODUCTS } from '../data/products';
import { Button, Divider, GoldFrame, SafeImage } from '../components/BrandPrimitives';
import { Logo } from '../components/Logo';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';

interface HomePageProps {
  onSelectCategory: (cat: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectCategory }) => {
  const { lang, t, navigate } = useStore();

  const featuredProducts = PRODUCTS.slice(0, 4);

  const categoryCards = [
    {
      id: 't-shirts',
      title: t.home.categories.tees.title,
      subtitle: t.home.categories.tees.subtitle,
      image: '/src/assets/images/tee_venom_heavy_1795782035443.jpg',
      caption: '[FOTO: T-Shirts em algodão orgânico 280g]',
    },
    {
      id: 'casacos',
      title: t.home.categories.jackets.title,
      subtitle: t.home.categories.jackets.subtitle,
      image: '/src/assets/images/jacket_sovereign_front_1795782033770.jpg',
      caption: '[FOTO: Casacos em cabedal de curtimento vegetal]',
    },
    {
      id: 'acessorios',
      title: t.home.categories.accessories.title,
      subtitle: t.home.categories.accessories.subtitle,
      image: '/src/assets/images/accessory_belt_leather_1795782036854.jpg',
      caption: '[FOTO: Acessórios em couro e latão envelhecido]',
    },
  ];

  return (
    <div>
      {/* 1. HERO EM ECRÃ INTEIRO */}
      <section className="relative min-h-[100svh] w-full flex items-end bg-[#0A0A0A] overflow-hidden">
        <SafeImage
          src="/src/assets/images/hero_lowvenom_campaign_1795782033980.jpg"
          alt="LowVenom — Campanha Rock & Elegance"
          caption={t.hero.photoCredit}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Scrim de contraste medido para garantir legibilidade AA */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/45 to-[#0A0A0A]/55"
        />

        {/* Marca de água discreta do símbolo com animação única no traço SVG */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-4%] top-[14%] w-[280px] sm:w-[420px] lg:w-[500px] opacity-[0.11]"
        >
          <Logo variant="symbol" isWatermark animateDraw className="w-full h-auto" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-8 pb-14 sm:pb-20 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="font-editorial italic font-semibold text-lg sm:text-xl text-[#B38B3E] tracking-[0.14em] mb-3">
              {t.hero.signature}
            </p>
            <h1 className="font-rocker text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] text-white text-balance">
              {t.hero.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F4EFE3]/90 max-w-lg leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" onClick={() => navigate('/loja')}>
                {t.hero.ctaPrimary}
              </Button>
              <Button variant="secondary" size="lg" onClick={() => navigate('/a-marca')}>
                {t.hero.ctaSecondary}
              </Button>
            </div>
          </motion.div>

          <a
            href="#featured-collection"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('featured-collection')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hidden md:inline-flex items-center gap-2.5 absolute bottom-6 right-8 text-[11px] text-[#9D9E9E]/90 hover:text-[#B38B3E] tracking-wide transition-colors"
          >
            <span>{t.hero.photoCredit}</span>
            <span aria-hidden="true" className="w-6 h-[1px] bg-[#B38B3E]/60" />
          </a>
        </div>
      </section>

      {/* 2. FAIXA DE MANIFESTO (Fundo Creme para respirar) */}
      <section className="bg-[#F4EFE3] text-[#231F20] py-16 sm:py-24 px-4 sm:px-8 border-y border-[#B38B3E]/40">
        <div className="max-w-4xl mx-auto text-center">
          <Divider tone="cream" className="max-w-xs mx-auto mb-8" />
          <blockquote className="font-editorial italic font-semibold text-[clamp(1.75rem,3.4vw,2.75rem)] leading-snug text-[#231F20] text-balance">
            “{t.manifesto.quote}”
          </blockquote>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#524C4A]">
            {t.manifesto.caption}
          </p>
        </div>
      </section>

      {/* 3. COLEÇÃO EM DESTAQUE */}
      <section id="featured-collection" className="bg-[#0A0A0A] py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-8 pb-6 border-b border-[#B38B3E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Logo variant="horizontal" tone="light" className="text-[16px] sm:text-[19px]" />
            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <span className="hidden sm:inline-block w-8 h-[1px] bg-[#B38B3E]/50" aria-hidden="true" />
              <span className="font-editorial italic text-[#B38B3E] tracking-[0.12em]">
                {lang === 'pt' ? 'Coleção I — Edição Numerada' : 'Collection I — Numbered Edition'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-rocker text-3xl sm:text-5xl text-white">
                {t.home.featuredTitle}
              </h2>
              <p className="mt-2 font-editorial italic text-xl text-[#F4EFE3]/85 max-w-2xl">
                {t.home.featuredSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/loja')}
              className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F4EFE3] hover:text-[#B38B3E] border-b border-[#B38B3E]/60 pb-1 self-start sm:self-auto cursor-pointer transition-colors"
            >
              {t.home.viewAll}
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} surface="dark" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CATEGORIAS (Universo de peça / Piece Universe) */}
      <section className="bg-[#121111] py-20 sm:py-24 px-4 sm:px-8 border-t border-[#B38B3E]/25">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-10 pb-6 border-b border-[#B38B3E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-editorial italic text-sm text-[#B38B3E] tracking-[0.12em]">
                {lang === 'pt' ? 'Arquitetura de Coleção' : 'Collection Architecture'}
              </span>
              <h2 className="mt-1 font-editorial font-semibold text-2xl sm:text-3xl text-[#F4EFE3]">
                {t.home.categoriesTitle}
              </h2>
            </div>
            <Logo variant="horizontal" tone="light" className="text-[15px] sm:text-[18px]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categoryCards.map((cat) => (
              <a
                key={cat.id}
                href="#/loja"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(cat.id);
                  navigate('/loja');
                }}
                className="group relative aspect-[4/5] overflow-hidden border border-[#B38B3E]/30 hover:border-[#B38B3E] transition-colors bg-[#0A0A0A]"
              >
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  caption={cat.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/30 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/30 to-transparent"
                />

                {/* Logótipo oficial integrado diretamente na imagem */}
                <div className="pointer-events-none absolute top-2 left-2 z-10">
                  <Logo
                    variant="horizontal"
                    tone="light"
                    className="text-[12px] sm:text-[14px]"
                  />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-6">
                  <h3 className="font-editorial font-semibold text-3xl text-white group-hover:text-[#B38B3E] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F4EFE3]/80 tracking-wide">{cat.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STORYTELLING "LOW + VENOM" (Fundo Creme, 2 colunas equilibradas) */}
      <section className="bg-[#F4EFE3] text-[#231F20] py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="font-editorial italic font-semibold text-lg text-[#0F3D2E] tracking-wide">
              {t.home.storyKicker}
            </span>
            <h2 className="mt-2 font-rocker text-3xl sm:text-5xl text-[#231F20] leading-tight">
              {t.home.storyTitle}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#231F20] leading-relaxed">
              {t.home.storyP1}
            </p>
            <p className="mt-4 text-base text-[#524C4A] leading-relaxed">{t.home.storyP2}</p>
            <div className="mt-8">
              <Button variant="outline-dark" onClick={() => navigate('/a-marca')}>
                {t.home.storyCta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <GoldFrame className="h-full bg-[#0A0A0A]" innerClassName="overflow-hidden h-full">
              <div className="relative h-full min-h-[380px]">
                <SafeImage
                  src="/src/assets/images/lookbook_editorial_duo_1795782037584.jpg"
                  alt={t.home.storyTitle}
                  caption="[FOTO: Silhueta LowVenom · Dualidade Rock & Alfaiataria]"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-2 left-2 z-10">
                  <Logo variant="horizontal" tone="light" className="text-[12px] sm:text-[14px]" />
                </div>
              </div>
            </GoldFrame>
          </div>
        </div>
      </section>

      {/* 6. DETALHE ARTESANAL (Fundo Verde Serpente --lv-green, SEM logótipo verde por cima) */}
      <section className="bg-[#0F3D2E] text-white py-20 sm:py-28 px-4 sm:px-8 border-y border-[#B38B3E]/50">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="font-editorial italic font-semibold text-lg text-[#B38B3E]">
              {t.home.craftKicker}
            </span>
            <h2 className="mt-2 font-rocker text-3xl sm:text-4xl text-white leading-tight">
              {t.home.craftTitle}
            </h2>
            <p className="mt-5 text-base text-[#F4EFE3]/90 leading-relaxed">{t.home.craftBody}</p>

            <ul className="mt-8 divide-y divide-[#B38B3E]/30 border-y border-[#B38B3E]/30">
              {t.home.craftItems.map((item) => (
                <li key={item.title} className="py-4">
                  <h3 className="font-editorial font-semibold text-xl text-[#F4EFE3]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#F4EFE3]/80">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <GoldFrame innerClassName="bg-[#0A0A0A] overflow-hidden">
              <div className="relative aspect-[3/4]">
                <SafeImage
                  src="/src/assets/images/jacket_lining_detail_1795782035435.jpg"
                  alt="Forro em seda verde serpente com botão gravado"
                  caption="[FOTO: Forro de casaco com símbolo e botão gravado]"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-1.5 left-1.5 z-10">
                  <Logo variant="horizontal" tone="light" className="text-[11px] sm:text-[12px]" />
                </div>
              </div>
            </GoldFrame>
            <GoldFrame innerClassName="bg-[#0A0A0A] overflow-hidden">
              <div className="relative aspect-[3/4]">
                <SafeImage
                  src="/src/assets/images/packaging_rigid_box_1795782036079.jpg"
                  alt="Caixa rígida preta com filete dourado e etiqueta creme"
                  caption="[FOTO: Caixa rígida exterior com filete dourado e etiqueta pendente]"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/25 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-1.5 left-1.5 z-10">
                  <Logo variant="horizontal" tone="light" className="text-[11px] sm:text-[12px]" />
                </div>
              </div>
            </GoldFrame>
          </div>
        </div>
      </section>

      {/* 7. LOOKBOOK (Grelha de 6 imagens) */}
      <section className="bg-[#0A0A0A] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#B38B3E]/25">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-rocker text-3xl sm:text-5xl text-white">
                {t.home.lookbookTitle}
              </h2>
              <p className="mt-2 font-editorial italic text-xl text-[#F4EFE3]/85">
                {t.home.lookbookSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/lookbook')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#F4EFE3] hover:text-[#B38B3E] border-b border-[#B38B3E]/60 pb-1 self-start sm:self-auto cursor-pointer transition-colors"
            >
              {t.home.lookbookCta}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {LOOKBOOK_FRAMES.map((frame) => (
              <a
                key={frame.id}
                href="#/lookbook"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/lookbook');
                }}
                className="group relative aspect-[3/4] overflow-hidden border border-[#B38B3E]/20 hover:border-[#B38B3E] transition-colors bg-[#121111]"
              >
                <SafeImage
                  src={frame.image}
                  alt={frame.title[lang]}
                  caption={frame.caption[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <span className="font-editorial italic text-sm text-[#F4EFE3]">
                    {frame.title[lang]}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
};
