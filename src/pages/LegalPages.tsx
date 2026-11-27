import React from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/BrandPrimitives';
import { Logo } from '../components/Logo';

interface LegalPageProps {
  doc: 'termos' | 'privacidade' | 'cookies' | 'envios' | 'ral';
}

export const LegalPage: React.FC<LegalPageProps> = ({ doc }) => {
  const { lang, navigate, updateCookieConsent } = useStore();

  const content = {
    termos: {
      title: lang === 'pt' ? 'Termos e Condições' : 'Terms & Conditions',
      sections:
        lang === 'pt'
          ? [
              [
                '1. Identificação',
                'A loja online LowVenom é explorada por [RAZÃO SOCIAL — PLACEHOLDER], com sede em [MORADA — PLACEHOLDER] e NIF [NIF — PLACEHOLDER], contacto geral@lowvenom.pt.',
              ],
              [
                '2. Preços e IVA',
                'Todos os preços apresentados incluem IVA à taxa legal em vigor em Portugal (23%). Os custos de envio são apresentados antes da confirmação da encomenda.',
              ],
              [
                '3. Direito de Livre Resolução',
                'Nos termos do Decreto-Lei n.º 24/2014, o cliente dispõe de 14 dias de calendário a contar da receção da peça para resolver o contrato sem necessidade de indicar motivo, desde que o artigo se mantenha sem uso e com etiqueta pendente intacta.',
              ],
            ]
          : [
              [
                '1. Company Identification',
                'The LowVenom storefront is operated by [LEGAL ENTITY — PLACEHOLDER], headquartered at [ADDRESS — PLACEHOLDER], VAT ID [NIF — PLACEHOLDER], email geral@lowvenom.pt.',
              ],
              [
                '2. Pricing & VAT',
                'All listed prices include Portuguese VAT (23%). Shipping charges are itemized prior to order confirmation.',
              ],
              [
                '3. Right of Withdrawal',
                'Under EU & Portuguese consumer law (Decree-Law 24/2014), you may return unworn garments with intact hang-tags within 14 calendar days of delivery.',
              ],
            ],
    },
    privacidade: {
      title: lang === 'pt' ? 'Política de Privacidade (RGPD)' : 'Privacy Policy (GDPR)',
      sections:
        lang === 'pt'
          ? [
              [
                '1. Responsável pelo Tratamento',
                'A LowVenom trata os seus dados pessoais em estrito cumprimento do Regulamento (UE) 2016/679 (RGPD) e da Lei n.º 58/2019.',
              ],
              [
                '2. Finalidades',
                'Processamento de encomendas, faturação, apoio ao cliente e envio de comunicações mediante consentimento prévio e explícito.',
              ],
              [
                '3. Direitos do Titular',
                'Pode exercer os direitos de acesso, retificação, apagamento, oposição e portabilidade através de geral@lowvenom.pt.',
              ],
            ]
          : [
              [
                '1. Data Controller',
                'LowVenom processes personal data in compliance with Regulation (EU) 2016/679 (GDPR).',
              ],
              [
                '2. Purpose',
                'Order fulfillment, invoicing, client care, and private dispatches strictly upon explicit consent.',
              ],
              [
                '3. Your Rights',
                'Access, rectification, erasure, and portability requests may be sent to geral@lowvenom.pt.',
              ],
            ],
    },
    cookies: {
      title: lang === 'pt' ? 'Política de Cookies' : 'Cookie Policy',
      sections:
        lang === 'pt'
          ? [
              [
                '1. Categorias de Cookies',
                'Utilizamos cookies essenciais (saco de compras, idioma e segurança) e, apenas após consentimento explícito, cookies analíticos e de preferência.',
              ],
              [
                '2. Gestão de Preferências',
                'Pode revogar ou atualizar o seu consentimento a qualquer momento.',
              ],
            ]
          : [
              [
                '1. Cookie Categories',
                'We rely on strictly necessary cookies (bag, language, security) and, only following explicit opt-in, analytics and communication cookies.',
              ],
              [
                '2. Managing Consent',
                'You can update or withdraw consent at any moment.',
              ],
            ],
    },
    envios: {
      title: lang === 'pt' ? 'Envios e Devoluções' : 'Shipping & Returns',
      sections:
        lang === 'pt'
          ? [
              [
                '1. Prazos e Embalagem',
                'Todas as encomendas seguem na caixa rígida preta LowVenom com bolsa de proteção. Portugal Continental: 2 a 4 dias úteis (gratuito acima de 250 €). União Europeia: 3 a 6 dias úteis.',
              ],
              [
                '2. Trocas e Devoluções',
                'Para iniciar uma devolução no prazo de 14 dias, escreva para geral@lowvenom.pt indicando a referência da encomenda.',
              ],
            ]
          : [
              [
                '1. Dispatch & Packaging',
                'Every order ships inside the matte black LowVenom rigid box with dust bag. Mainland Portugal: 2–4 business days (complimentary above €250). EU: 3–6 business days.',
              ],
              [
                '2. Returns',
                'To request a return within 14 days, email geral@lowvenom.pt with your order reference.',
              ],
            ],
    },
    ral: {
      title:
        lang === 'pt'
          ? 'Resolução Alternativa de Litígios & Livro de Reclamações'
          : 'Alternative Dispute Resolution & Complaints Book',
      sections:
        lang === 'pt'
          ? [
              [
                '1. Entidade RAL (Lei n.º 144/2015)',
                'Em caso de litígio, o consumidor pode recorrer a uma Entidade de Resolução Alternativa de Litígios de Consumo: CNIACC — Centro Nacional de Informação e Arbitragem de Conflitos de Consumo (www.cniacc.pt) ou ao Centro de Arbitragem da respetiva área de residência.',
              ],
              [
                '2. Livro de Reclamações Eletrónico',
                'Disponível em www.livroreclamacoes.pt em cumprimento da legislação portuguesa aplicável.',
              ],
            ]
          : [
              [
                '1. Consumer Arbitration (Law 144/2015)',
                'In the event of a dispute, EU/Portuguese consumers may contact CNIACC (www.cniacc.pt) or their local Consumer Arbitration Center.',
              ],
              [
                '2. Electronic Complaints Book',
                'Accessible at www.livroreclamacoes.pt under mandatory Portuguese consumer protection law.',
              ],
            ],
    },
  }[doc];

  return (
    <div className="bg-[#F4EFE3] text-[#231F20] min-h-screen pt-32 pb-24 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <p className="font-editorial italic text-lg text-[#0F3D2E]">LowVenom · Legal</p>
        <h1 className="mt-1 font-rocker text-3xl sm:text-5xl text-[#231F20]">{content.title}</h1>

        <div className="mt-10 space-y-8 border-t border-[#231F20]/20 pt-8">
          {content.sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="font-editorial font-semibold text-2xl text-[#231F20] mb-2">
                {heading}
              </h2>
              <p className="text-sm sm:text-base text-[#524C4A] leading-relaxed">{body}</p>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[#231F20]/20 flex flex-wrap gap-4">
          {doc === 'cookies' && (
            <Button
              variant="outline-dark"
              onClick={() => updateCookieConsent(false, false)}
            >
              {lang === 'pt' ? 'Rejeitar cookies opcionais' : 'Reject optional cookies'}
            </Button>
          )}
          <a
            href="https://www.livroreclamacoes.pt/Inicio/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center px-5 py-2.5 text-xs uppercase tracking-[0.12em] bg-[#231F20] text-[#F4EFE3] hover:bg-[#0F3D2E] transition-colors"
          >
            Livro de Reclamações Eletrónico
          </a>
          <Button variant="outline-dark" onClick={() => navigate('/')}>
            {lang === 'pt' ? 'Voltar ao início' : 'Return home'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  const { t, navigate } = useStore();
  return (
    <div className="bg-[#0A0A0A] min-h-[85vh] pt-28 pb-20 px-4 flex flex-col items-center justify-center text-center">
      {/* Símbolo isolado permitido em 404 pois o cabeçalho mantém o logótipo completo */}
      <Logo variant="symbol" tone="light" className="w-24 h-28 mb-6" />
      <h1 className="font-rocker text-3xl sm:text-5xl text-white max-w-xl text-balance">
        {t.notFound.title}
      </h1>
      <p className="mt-3 font-editorial italic text-xl text-[#9D9E9E] max-w-md">
        {t.notFound.body}
      </p>
      <Button variant="primary" className="mt-8" onClick={() => navigate('/loja')}>
        {t.notFound.cta}
      </Button>
    </div>
  );
};
