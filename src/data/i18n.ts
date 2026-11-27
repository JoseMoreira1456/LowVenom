import { Language } from '../types';

export interface Translations {
  nav: {
    collections: string;
    shop: string;
    brand: string;
    lookbook: string;
    contact: string;
    search: string;
    account: string;
    wishlist: string;
    cart: string;
    menu: string;
    close: string;
  };
  hero: {
    title: string;
    signature: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    photoCredit: string;
  };
  manifesto: {
    quote: string;
    caption: string;
  };
  home: {
    featuredTitle: string;
    featuredSubtitle: string;
    viewAll: string;
    categoriesTitle: string;
    categories: {
      tees: { title: string; subtitle: string };
      jackets: { title: string; subtitle: string };
      accessories: { title: string; subtitle: string };
    };
    storyKicker: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyCta: string;
    craftKicker: string;
    craftTitle: string;
    craftBody: string;
    craftItems: { title: string; detail: string }[];
    lookbookTitle: string;
    lookbookSubtitle: string;
    lookbookCta: string;
  };
  product: {
    newTag: string;
    limitedTag: string;
    vatIncluded: string;
    selectSize: string;
    sizeGuide: string;
    color: string;
    inStock: string;
    lowStock: string;
    outOfStock: string;
    addToCart: string;
    added: string;
    addToWishlist: string;
    removeFromWishlist: string;
    materialsTitle: string;
    shippingTitle: string;
    shippingBody: string;
    completeLook: string;
    backToShop: string;
    sku: string;
  };
  shop: {
    title: string;
    subtitle: string;
    allCategories: string;
    categoryLabels: Record<string, string>;
    sizeFilter: string;
    allSizes: string;
    colorFilter: string;
    allColors: string;
    sortLabel: string;
    sortOptions: {
      featured: string;
      priceAsc: string;
      priceDesc: string;
      newest: string;
    };
    resultsCount: string;
    loadMore: string;
    empty: string;
    resetFilters: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    exploreShop: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
    packagingNote: string;
    subtotal: string;
    shippingLabel: string;
    shippingFree: string;
    total: string;
    checkout: string;
    remove: string;
    size: string;
  };
  checkout: {
    title: string;
    steps: [string, string, string];
    step1Title: string;
    step2Title: string;
    step3Title: string;
    fullName: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
    city: string;
    country: string;
    shippingStandard: string;
    shippingExpress: string;
    paymentMethods: {
      mbway: string;
      multibanco: string;
      card: string;
      paypal: string;
    };
    mbwayPhone: string;
    integrationNote: string;
    placeOrder: string;
    continue: string;
    back: string;
    summaryTitle: string;
    confirmedTitle: string;
    confirmedBody: string;
    orderRef: string;
    backHome: string;
  };
  newsletter: {
    title: string;
    body: string;
    placeholder: string;
    consent: string;
    submit: string;
    success: string;
    errorEmail: string;
    errorConsent: string;
  };
  cookies: {
    title: string;
    body: string;
    essential: string;
    essentialDesc: string;
    analytics: string;
    analyticsDesc: string;
    marketing: string;
    marketingDesc: string;
    acceptAll: string;
    savePrefs: string;
    rejectOptional: string;
  };
  brandPage: {
    title: string;
    subtitle: string;
    intro: string;
    dualityTitle: string;
    dualityBody: string;
    sketchesTitle: string;
    sketchesBody: string;
    typographyTitle: string;
    typographyBody: string;
    manualTitle: string;
    manualBody: string;
    placeholdersTitle: string;
    placeholdersBody: string;
  };
  contactPage: {
    title: string;
    subtitle: string;
    emailLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    hoursLabel: string;
    hoursPlaceholder: string;
    formTitle: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    consent: string;
    send: string;
    sent: string;
  };
  accountPage: {
    title: string;
    signInTab: string;
    registerTab: string;
    ordersTab: string;
    wishlistTab: string;
    addressesTab: string;
    signOut: string;
    emptyOrders: string;
    emptyWishlist: string;
  };
  footer: {
    colShop: string;
    colBrand: string;
    colSupport: string;
    colLegal: string;
    payments: string;
    complaintsBook: string;
    rights: string;
    ral: string;
  };
  notFound: {
    title: string;
    body: string;
    cta: string;
  };
}

export const COPY: Record<Language, Translations> = {
  pt: {
    nav: {
      collections: 'Coleções',
      shop: 'Loja',
      brand: 'A Marca',
      lookbook: 'Lookbook',
      contact: 'Contactos',
      search: 'Pesquisar',
      account: 'Conta',
      wishlist: 'Favoritos',
      cart: 'Saco',
      menu: 'Menu',
      close: 'Fechar',
    },
    hero: {
      title: 'Fala baixo. Morde.',
      signature: 'ROCK & ELEGANCE',
      subtitle: 'Vestuário rock com acabamento de alfaiataria portuguesa. Luxo contido, corte preciso.',
      ctaPrimary: 'Ver coleção',
      ctaSecondary: 'A nossa história',
      photoCredit: '[FOTO: Campanha LowVenom · Arcada em Lisboa ao crepúsculo]',
    },
    manifesto: {
      quote: 'Feito para quem não precisa de levantar a voz.',
      caption: 'Elegância perigosa · Alfaiataria portuguesa',
    },
    home: {
      featuredTitle: 'Coleção em destaque',
      featuredSubtitle: 'Peças de série limitada em cabedal, seda jacquard e algodão orgânico pesado.',
      viewAll: 'Ver toda a loja',
      categoriesTitle: 'Universo de peça',
      categories: {
        tees: { title: 'T-Shirts', subtitle: 'Algodão pesado 240–280 g/m²' },
        jackets: { title: 'Casacos', subtitle: 'Cabedal vegetal e forro verde serpente' },
        accessories: { title: 'Acessórios', subtitle: 'Couro curtido e latão envelhecido' },
      },
      storyKicker: 'Low + Venom',
      storyTitle: 'Duas cabeças. Uma só linha.',
      storyP1:
        'Low significa discrição e peso. Venom é o corte inesperado que permanece. A marca nasceu da convicção de que o rock não precisa de excesso nem caricatura para impor respeito.',
      storyP2:
        'O monograma formado por duas serpentes entrelaçadas desenha as iniciais L e V. Uma cabeça em perfil vigia o movimento; a outra encara de frente a precisão da alfaiataria.',
      storyCta: 'Explorar o manual e a história',
      craftKicker: 'Detalhe artesanal',
      craftTitle: 'O luxo que só se vê de perto',
      craftBody:
        'Cada peça sai do atelier dentro de uma caixa rígida preta com filete dourado. O que não se exibe à distância revela-se no toque: o forro interior em seda verde serpente, os botões gravados em metal fosco e as etiquetas pendentes em algodão espesso.',
      craftItems: [
        {
          title: 'Forro com símbolo',
          detail: 'Seda jacquard verde serpente tecida com o monograma entrelaçado.',
        },
        {
          title: 'Caixa rígida & pendente',
          detail: 'Moldura dupla a ouro velho e etiqueta numerada com cordão natural.',
        },
        {
          title: 'Ferragens exclusivas',
          detail: 'Botões de mola gravados e fechos em latão escovado sem brilho excessivo.',
        },
      ],
      lookbookTitle: 'Lookbook',
      lookbookSubtitle: 'Silhuetas noturnas fotografadas em pedra, sombra e luz baixa.',
      lookbookCta: 'Abrir galeria editorial',
    },
    product: {
      newTag: 'Novo',
      limitedTag: 'Edição limitada',
      vatIncluded: 'IVA incluído',
      selectSize: 'Tamanho',
      sizeGuide: 'Guia de tamanhos',
      color: 'Cor',
      inStock: 'Disponível para envio imediato',
      lowStock: 'Últimas unidades disponíveis',
      outOfStock: 'Esgotado neste tamanho',
      addToCart: 'Adicionar ao saco',
      added: 'Adicionado ao saco',
      addToWishlist: 'Guardar nos favoritos',
      removeFromWishlist: 'Remover dos favoritos',
      materialsTitle: 'Materiais e cuidados',
      shippingTitle: 'Envios e devoluções',
      shippingBody:
        'Envio gratuito em Portugal Continental para encomendas superiores a 250 €. Entrega em 2 a 4 dias úteis na caixa rígida LowVenom. Devoluções aceites até 14 dias após receção, desde que a etiqueta pendente permaneça intacta.',
      completeLook: 'Completa o look',
      backToShop: 'Voltar à loja',
      sku: 'Referência',
    },
    shop: {
      title: 'Loja',
      subtitle: 'Todas as peças são produzidas em séries curtas e numeradas.',
      allCategories: 'Todas',
      categoryLabels: {
        casacos: 'Casacos',
        't-shirts': 'T-Shirts',
        camisas: 'Camisas',
        acessorios: 'Acessórios',
      },
      sizeFilter: 'Tamanho',
      allSizes: 'Todos',
      colorFilter: 'Cor',
      allColors: 'Todas',
      sortLabel: 'Ordenar',
      sortOptions: {
        featured: 'Destaques',
        priceAsc: 'Preço: menor para maior',
        priceDesc: 'Preço: maior para menor',
        newest: 'Novidades',
      },
      resultsCount: 'peças encontradas',
      loadMore: 'Carregar mais peças',
      empty: 'Nenhuma peça corresponde aos filtros escolhidos.',
      resetFilters: 'Limpar filtros',
    },
    cart: {
      title: 'O seu saco',
      emptyTitle: 'O saco está vazio.',
      emptyBody: 'Explore a coleção para descobrir peças em cabedal, seda e algodão pesado.',
      exploreShop: 'Explorar loja',
      freeShippingUnlocked: 'Envio gratuito incluído para Portugal.',
      freeShippingRemaining: 'Faltam {amount} para envio gratuito em Portugal.',
      packagingNote: 'Inclui caixa rígida preta com filete dourado e bolsa de proteção.',
      subtotal: 'Subtotal (IVA incl.)',
      shippingLabel: 'Envio estimado',
      shippingFree: 'Gratuito',
      total: 'Total',
      checkout: 'Finalizar encomenda',
      remove: 'Remover',
      size: 'Tamanho',
    },
    checkout: {
      title: 'Finalizar encomenda',
      steps: ['Dados e entrega', 'Envio', 'Pagamento'],
      step1Title: 'Identificação e morada de entrega',
      step2Title: 'Método de envio',
      step3Title: 'Pagamento seguro',
      fullName: 'Nome completo',
      email: 'Email',
      phone: 'Telemóvel (para MB WAY / transportadora)',
      address: 'Morada completa',
      postalCode: 'Código postal',
      city: 'Localidade',
      country: 'País',
      shippingStandard: 'CTT Expresso / Transportadora (2–4 dias úteis)',
      shippingExpress: 'Entrega Prioritária Atelier (24h úteis)',
      paymentMethods: {
        mbway: 'MB WAY',
        multibanco: 'Referência Multibanco',
        card: 'Cartão de Crédito / Débito (Stripe)',
        paypal: 'PayPal',
      },
      mbwayPhone: 'Número de telemóvel associado ao MB WAY',
      integrationNote:
        '[INTEGRAÇÃO PAGAMENTO: Preparado para Stripe PaymentIntents / SIBS MB WAY & Multibanco / Shopify Checkout]',
      placeOrder: 'Confirmar encomenda',
      continue: 'Continuar',
      back: 'Voltar',
      summaryTitle: 'Resumo da encomenda',
      confirmedTitle: 'Encomenda registada',
      confirmedBody:
        'A sua peça está a ser preparada no atelier e seguirá na caixa rígida LowVenom. Enviámos o resumo para o seu email.',
      orderRef: 'Referência da encomenda',
      backHome: 'Regressar ao início',
    },
    newsletter: {
      title: 'Círculo Privado',
      body: 'Acesso antecipado a séries numeradas e edições de atelier. Sem ruído.',
      placeholder: 'O seu endereço de email',
      consent: 'Aceito receber comunicações da LowVenom e li a Política de Privacidade (RGPD).',
      submit: 'Subscrever',
      success: 'Registo confirmado. Receberá apenas o essencial.',
      errorEmail: 'Introduza um endereço de email válido.',
      errorConsent: 'É necessário aceitar a Política de Privacidade para subscrever.',
    },
    cookies: {
      title: 'Privacidade e Cookies',
      body: 'Utilizamos cookies essenciais para o funcionamento da loja e, mediante o seu consentimento, cookies analíticos e de preferência.',
      essential: 'Essenciais (sempre ativos)',
      essentialDesc: 'Saco de compras, idioma e segurança de sessão.',
      analytics: 'Analíticos',
      analyticsDesc: 'Medição anónima de navegação e desempenho das coleções.',
      marketing: 'Comunicação',
      marketingDesc: 'Personalização de lançamentos e convites privados.',
      acceptAll: 'Aceitar todos',
      savePrefs: 'Guardar seleção',
      rejectOptional: 'Apenas essenciais',
    },
    brandPage: {
      title: 'A Marca',
      subtitle: 'Sombria, refinada, segura. Luxo contido, nunca ostentação.',
      intro:
        'A LowVenom é uma casa portuguesa de vestuário que cruza a energia crua do rock com a disciplina silenciosa da alfaiataria europeia.',
      dualityTitle: 'As Duas Serpentes',
      dualityBody:
        'O símbolo entrelaça duas serpentes num monograma L + V. As duas cabeças representam a dualidade permanente da marca: o instinto do rock e a contenção da elegância.',
      sketchesTitle: 'Do papel quadriculado à peça final',
      sketchesBody:
        'Antes do traço vetorial, o monograma nasceu à mão em papel quadriculado, procurando a curva exata entre presa, lâmina e movimento.',
      typographyTitle: 'Contraste tipográfico',
      typographyBody:
        'New Rocker ancora o nome no universo gótico e rock. Cormorant Garamond traz o traço fino e clássico à assinatura "ROCK & ELEGANCE". O contraste é intencional.',
      manualTitle: 'Especificação do Logótipo & Guia de Manutenção',
      manualBody:
        'O componente <Logo /> impõe automaticamente a margem de segurança igual à altura da letra "L" e os tamanhos mínimos do manual (76 px horizontal, 60 px vertical).',
      placeholdersTitle: 'Lista de [PLACEHOLDERS] a preencher antes do lançamento',
      placeholdersBody:
        'Todos os elementos abaixo estão estruturados no código e assinalados para substituição direta.',
    },
    contactPage: {
      title: 'Contactos',
      subtitle: 'Atendimento direto do atelier para questões sobre peças, medidas ou imprensa.',
      emailLabel: 'Email geral',
      addressLabel: 'Atelier & Pontos de Venda',
      addressPlaceholder: '[MORADA ATELIER / PONTOS DE VENDA — PLACEHOLDER]',
      hoursLabel: 'Horário de atendimento',
      hoursPlaceholder: '[HORÁRIO DE ATENDIMENTO — Ex: Segunda a Sexta, 10h00–19h00]',
      formTitle: 'Enviar mensagem',
      name: 'Nome',
      email: 'Email',
      subject: 'Assunto',
      message: 'Mensagem',
      consent: 'Consinto o tratamento dos meus dados para resposta a este pedido (RGPD).',
      send: 'Enviar mensagem',
      sent: 'Mensagem enviada. Responderemos através de geral@lowvenom.pt.',
    },
    accountPage: {
      title: 'Área de Cliente',
      signInTab: 'Entrar',
      registerTab: 'Criar conta',
      ordersTab: 'Encomendas',
      wishlistTab: 'Favoritos',
      addressesTab: 'Moradas',
      signOut: 'Terminar sessão',
      emptyOrders: 'Ainda não efetuou encomendas nesta sessão.',
      emptyWishlist: 'Ainda não guardou peças nos favoritos.',
    },
    footer: {
      colShop: 'Loja',
      colBrand: 'A Marca',
      colSupport: 'Apoio ao Cliente',
      colLegal: 'Informação Legal',
      payments: 'Pagamentos aceites',
      complaintsBook: 'Livro de Reclamações Eletrónico',
      rights: 'Todos os direitos reservados.',
      ral: 'Resolução Alternativa de Litígios',
    },
    notFound: {
      title: 'Esta serpente perdeu o caminho.',
      body: 'A página procurada não existe ou foi recolhida do arquivo.',
      cta: 'Voltar à loja',
    },
  },
  en: {
    nav: {
      collections: 'Collections',
      shop: 'Shop',
      brand: 'The House',
      lookbook: 'Lookbook',
      contact: 'Contact',
      search: 'Search',
      account: 'Account',
      wishlist: 'Saved',
      cart: 'Bag',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      title: 'Speak low. Bite.',
      signature: 'ROCK & ELEGANCE',
      subtitle: 'Portuguese rock tailoring. Restrained luxury, razor-sharp cut.',
      ctaPrimary: 'View collection',
      ctaSecondary: 'Our story',
      photoCredit: '[PHOTO: LowVenom Campaign · Lisbon arcade at twilight]',
    },
    manifesto: {
      quote: 'Made for those who never need to raise their voice.',
      caption: 'Dangerous elegance · Portuguese tailoring',
    },
    home: {
      featuredTitle: 'Featured Collection',
      featuredSubtitle: 'Limited-edition pieces in leather, jacquard silk and heavyweight organic cotton.',
      viewAll: 'View full store',
      categoriesTitle: 'Wardrobe Architecture',
      categories: {
        tees: { title: 'T-Shirts', subtitle: 'Heavyweight 240–280 gsm cotton' },
        jackets: { title: 'Jackets', subtitle: 'Vegetable-tanned leather & silk lining' },
        accessories: { title: 'Accessories', subtitle: 'Bridle leather & aged brass' },
      },
      storyKicker: 'Low + Venom',
      storyTitle: 'Two heads. One sharp line.',
      storyP1:
        'Low stands for discretion and weight. Venom is the unexpected edge that lingers. The house was founded on the conviction that rock never needs excess or caricature to command a room.',
      storyP2:
        'The intertwined two-serpent monogram draws the initials L and V. One head watches in profile; the other faces forward with tailored precision.',
      storyCta: 'Explore the brand manual & story',
      craftKicker: 'Artisanal Detail',
      craftTitle: 'Luxury revealed up close',
      craftBody:
        'Every garment leaves the atelier inside a matte black rigid box framed in antique gold. What stays understated from afar speaks up close: serpent-green silk jacquard linings, matte engraved hardware, and heavy cotton hang-tags.',
      craftItems: [
        {
          title: 'Signature Silk Lining',
          detail: 'Serpent-green jacquard silk woven with the intertwined monogram.',
        },
        {
          title: 'Rigid Box & Hang-Tag',
          detail: 'Double antique gold hairline frame and numbered cotton card.',
        },
        {
          title: 'Bespoke Hardware',
          detail: 'Engraved matte snaps and brushed solid brass zips.',
        },
      ],
      lookbookTitle: 'Lookbook',
      lookbookSubtitle: 'Nocturnal silhouettes captured in stone, shadow, and low light.',
      lookbookCta: 'Open editorial gallery',
    },
    product: {
      newTag: 'New',
      limitedTag: 'Limited edition',
      vatIncluded: 'VAT included',
      selectSize: 'Size',
      sizeGuide: 'Size guide',
      color: 'Color',
      inStock: 'Available for immediate dispatch',
      lowStock: 'Final pieces remaining',
      outOfStock: 'Sold out in this size',
      addToCart: 'Add to bag',
      added: 'Added to bag',
      addToWishlist: 'Save to wishlist',
      removeFromWishlist: 'Remove from wishlist',
      materialsTitle: 'Materials & care',
      shippingTitle: 'Shipping & returns',
      shippingBody:
        'Complimentary shipping in mainland Portugal on orders above €250. Delivered within 2–4 business days in the LowVenom rigid box. Returns accepted within 14 days with original hang-tag attached.',
      completeLook: 'Complete the look',
      backToShop: 'Back to shop',
      sku: 'Reference',
    },
    shop: {
      title: 'Shop',
      subtitle: 'All garments are crafted in short, numbered editions.',
      allCategories: 'All',
      categoryLabels: {
        casacos: 'Jackets',
        't-shirts': 'T-Shirts',
        camisas: 'Shirts',
        acessorios: 'Accessories',
      },
      sizeFilter: 'Size',
      allSizes: 'All',
      colorFilter: 'Color',
      allColors: 'All',
      sortLabel: 'Sort',
      sortOptions: {
        featured: 'Featured',
        priceAsc: 'Price: low to high',
        priceDesc: 'Price: high to low',
        newest: 'Newest',
      },
      resultsCount: 'pieces',
      loadMore: 'Load more pieces',
      empty: 'No pieces match the selected filters.',
      resetFilters: 'Reset filters',
    },
    cart: {
      title: 'Your bag',
      emptyTitle: 'Your bag is empty.',
      emptyBody: 'Explore the collection for calfskin outerwear, silk tailoring, and heavyweight tees.',
      exploreShop: 'Explore shop',
      freeShippingUnlocked: 'Complimentary Portugal shipping unlocked.',
      freeShippingRemaining: '{amount} away from complimentary Portugal shipping.',
      packagingNote: 'Includes matte black rigid box with gold hairline and silk dust bag.',
      subtotal: 'Subtotal (VAT incl.)',
      shippingLabel: 'Estimated shipping',
      shippingFree: 'Complimentary',
      total: 'Total',
      checkout: 'Proceed to checkout',
      remove: 'Remove',
      size: 'Size',
    },
    checkout: {
      title: 'Checkout',
      steps: ['Details & address', 'Shipping', 'Payment'],
      step1Title: 'Contact & delivery address',
      step2Title: 'Shipping method',
      step3Title: 'Secure payment',
      fullName: 'Full name',
      email: 'Email',
      phone: 'Phone (for MB WAY / courier)',
      address: 'Street address',
      postalCode: 'Postal code',
      city: 'City',
      country: 'Country',
      shippingStandard: 'Tracked Courier (2–4 business days)',
      shippingExpress: 'Priority Atelier Dispatch (24h business)',
      paymentMethods: {
        mbway: 'MB WAY',
        multibanco: 'Multibanco Reference',
        card: 'Credit / Debit Card (Stripe)',
        paypal: 'PayPal',
      },
      mbwayPhone: 'Phone number linked to MB WAY',
      integrationNote:
        '[PAYMENT INTEGRATION: Ready for Stripe PaymentIntents / SIBS MB WAY & Multibanco / Shopify Checkout]',
      placeOrder: 'Confirm order',
      continue: 'Continue',
      back: 'Back',
      summaryTitle: 'Order summary',
      confirmedTitle: 'Order confirmed',
      confirmedBody:
        'Your garment is being prepared in the atelier and will arrive in the LowVenom rigid box. Summary sent by email.',
      orderRef: 'Order reference',
      backHome: 'Return home',
    },
    newsletter: {
      title: 'Private Circle',
      body: 'Early access to numbered runs and atelier editions. No noise.',
      placeholder: 'Your email address',
      consent: 'I agree to receive LowVenom dispatches and accept the Privacy Policy (GDPR).',
      submit: 'Subscribe',
      success: 'Confirmed. You will hear from us only when it matters.',
      errorEmail: 'Please enter a valid email address.',
      errorConsent: 'Please accept the Privacy Policy to subscribe.',
    },
    cookies: {
      title: 'Privacy & Cookies',
      body: 'We use essential cookies to operate the storefront and, with your permission, analytics and preference cookies.',
      essential: 'Essential (always active)',
      essentialDesc: 'Shopping bag, language, and session security.',
      analytics: 'Analytics',
      analyticsDesc: 'Anonymous browsing metrics and collection performance.',
      marketing: 'Communications',
      marketingDesc: 'Tailored launch dispatches and private previews.',
      acceptAll: 'Accept all',
      savePrefs: 'Save selection',
      rejectOptional: 'Essential only',
    },
    brandPage: {
      title: 'The House',
      subtitle: 'Dark, refined, assured. Quiet luxury, never ostentation.',
      intro:
        'LowVenom is a Portuguese clothing house bridging raw rock energy with the silent discipline of European tailoring.',
      dualityTitle: 'The Two Serpents',
      dualityBody:
        'The emblem intertwines two serpents into an L + V monogram. The dual heads express the house duality: rock instinct and tailored restraint.',
      sketchesTitle: 'From graph paper to final cut',
      sketchesBody:
        'Before vector geometry, the monogram was drawn by hand on squared notebook paper, searching for the exact tension between fang, blade, and curve.',
      typographyTitle: 'Typographic Contrast',
      typographyBody:
        'New Rocker anchors the wordmark in gothic rock heritage. Cormorant Garamond brings classic fine-line balance to "ROCK & ELEGANCE". The contrast is deliberate.',
      manualTitle: 'Logo Specification & Maintenance Guide',
      manualBody:
        'The <Logo /> component automatically enforces the L-height clear-space rule and minimum dimensions (76px horizontal, 60px vertical).',
      placeholdersTitle: '[PLACEHOLDERS] checklist before launch',
      placeholdersBody:
        'Every item below is structured in the codebase and clearly tagged for direct replacement.',
    },
    contactPage: {
      title: 'Contact',
      subtitle: 'Direct atelier correspondence for garment inquiries, sizing, or press.',
      emailLabel: 'General email',
      addressLabel: 'Atelier & Stockists',
      addressPlaceholder: '[ATELIER ADDRESS / STOCKISTS — PLACEHOLDER]',
      hoursLabel: 'Atelier hours',
      hoursPlaceholder: '[OPENING HOURS — e.g., Mon–Fri, 10:00–19:00]',
      formTitle: 'Send a message',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      consent: 'I consent to the processing of my details to answer this inquiry (GDPR).',
      send: 'Send message',
      sent: 'Message received. Our team will reply via geral@lowvenom.pt.',
    },
    accountPage: {
      title: 'Client Account',
      signInTab: 'Sign in',
      registerTab: 'Create account',
      ordersTab: 'Orders',
      wishlistTab: 'Saved',
      addressesTab: 'Addresses',
      signOut: 'Sign out',
      emptyOrders: 'No orders placed in this session yet.',
      emptyWishlist: 'You have not saved any garments yet.',
    },
    footer: {
      colShop: 'Shop',
      colBrand: 'The House',
      colSupport: 'Client Care',
      colLegal: 'Legal',
      payments: 'Accepted payments',
      complaintsBook: 'Electronic Complaints Book',
      rights: 'All rights reserved.',
      ral: 'Alternative Dispute Resolution',
    },
    notFound: {
      title: 'This serpent lost its trail.',
      body: 'The requested page does not exist or has been withdrawn from the archive.',
      cta: 'Return to store',
    },
  },
};
