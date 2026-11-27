import { Product } from '../types';

/**
 * Catálogo estruturado LowVenom.
 * NOTA PARA PRODUÇÃO:
 * - Os valores `priceEur` estão assinalados como [PLACEHOLDER] e devem ser substituídos pelos PVP finais (com IVA).
 * - Preparado para integração direta com Shopify Storefront API ou Stripe Checkout.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'lv-jacket-01',
    slug: 'casaco-soberano-cabedal',
    sku: 'LV-OW-001',
    name: {
      pt: 'Casaco Soberano em Cabedal',
      en: 'Sovereign Calfskin Jacket',
    },
    collection: {
      pt: 'Coleção I — Noite Branca',
      en: 'Collection I — White Night',
    },
    category: 'casacos',
    priceEur: 890,
    tag: 'limited',
    colors: [
      {
        id: 'obsidian',
        name: { pt: 'Preto Obsidiana', en: 'Obsidian Black' },
        hex: '#0A0A0A',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { XS: 2, S: 4, M: 5, L: 3, XL: 1 },
    images: {
      primary: '/src/assets/images/jacket_sovereign_front_1795782033770.jpg',
      secondary: '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
      gallery: [
        '/src/assets/images/jacket_sovereign_front_1795782033770.jpg',
        '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
        '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      ],
      caption: {
        pt: '[FOTO: Casaco em pele de vitelo preto mate com forro em seda verde serpente]',
        en: '[PHOTO: Matte black calfskin leather jacket with serpent green silk lining]',
      },
    },
    description: {
      pt: 'Corte de alfaiataria estruturado em pele de vitelo de grão integral. O exterior mantém a sobriedade do preto mate; o interior revela o forro exclusivo em jacquard de seda verde serpente com o monograma entrelaçado.',
      en: 'Structured tailoring cut from full-grain matte black calfskin. Quiet restraint on the outside; inside, a custom serpent-green silk jacquard lining woven with the intertwined monogram.',
    },
    materialsAndCare: [
      {
        pt: 'Exterior: 100% pele de vitelo de curtimento vegetal (Portugal).',
        en: 'Shell: 100% vegetable-tanned calfskin leather (Portugal).',
      },
      {
        pt: 'Forro: 100% seda jacquard verde serpente com monograma LowVenom.',
        en: 'Lining: 100% serpent-green jacquard silk with LowVenom monogram.',
      },
      {
        pt: 'Ferragens: latão envelhecido maciço e botões gravados em preto mate.',
        en: 'Hardware: solid aged brass zips and matte black engraved snap buttons.',
      },
      {
        pt: 'Limpeza exclusiva por especialista em pele. Guardar no saco de proteção fornecido.',
        en: 'Specialist leather cleaning only. Store inside the supplied silk dust bag.',
      },
    ],
    details: [
      {
        pt: 'Série numerada — 50 unidades produzidas no norte de Portugal.',
        en: 'Numbered edition — 50 pieces crafted in northern Portugal.',
      },
      {
        pt: 'Entregue em caixa rígida preta com filete dourado e etiqueta pendente em algodão.',
        en: 'Delivered in matte black rigid box with antique gold hairline and cotton hang-tag.',
      },
    ],
    relatedIds: ['lv-tee-01', 'lv-shirt-01', 'lv-belt-01'],
  },
  {
    id: 'lv-tee-01',
    slug: 't-shirt-veneno-280g',
    sku: 'LV-TS-002',
    name: {
      pt: 'T-Shirt Veneno 280g',
      en: 'Venom Heavyweight Tee 280gsm',
    },
    collection: {
      pt: 'Coleção I — Noite Branca',
      en: 'Collection I — White Night',
    },
    category: 't-shirts',
    priceEur: 115,
    tag: 'new',
    colors: [
      {
        id: 'washed-black',
        name: { pt: 'Preto Lavado', en: 'Washed Obsidian' },
        hex: '#1E1D1D',
      },
      {
        id: 'ink',
        name: { pt: 'Preto Tinta', en: 'Ink Black' },
        hex: '#231F20',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { XS: 8, S: 12, M: 14, L: 9, XL: 4 },
    images: {
      primary: '/src/assets/images/tee_venom_heavy_1795782035443.jpg',
      secondary: '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      gallery: [
        '/src/assets/images/tee_venom_heavy_1795782035443.jpg',
        '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      ],
      caption: {
        pt: '[FOTO: T-shirt algodão orgânico 280g/m² com gola arquitetónica]',
        en: '[PHOTO: 280gsm organic cotton heavyweight t-shirt with architectural collar]',
      },
    },
    description: {
      pt: 'Jersey pesado de 280 g/m² em algodão orgânico português. Gola subida em canelado duplo que mantém a estrutura sem ceder, acabamento lavado a enzimas e etiqueta interior em cetim com filete dourado.',
      en: 'Heavyweight 280gsm Portuguese organic cotton jersey. Double-ribbed architectural collar engineered to hold its shape, enzyme-washed finish, and woven satin neck label.',
    },
    materialsAndCare: [
      {
        pt: '100% algodão orgânico penteado (280 g/m²).',
        en: '100% combed organic cotton (280 gsm).',
      },
      {
        pt: 'Lavar do avesso a 30 °C. Não usar máquina de secar.',
        en: 'Wash inside out at 30 °C. Do not tumble dry.',
      },
    ],
    details: [
      {
        pt: 'Corte direito ligeiramente descaído nos ombros.',
        en: 'Straight tailored drape with subtle dropped shoulder.',
      },
      {
        pt: 'Bordado tonal discreto do símbolo na nuca.',
        en: 'Tonal embroidered serpent monogram at back nape.',
      },
    ],
    relatedIds: ['lv-jacket-01', 'lv-belt-01', 'lv-shirt-01'],
  },
  {
    id: 'lv-shirt-01',
    slug: 'camisa-noturna-seda',
    sku: 'LV-SH-003',
    name: {
      pt: 'Camisa Noturna Seda & Algodão',
      en: 'Nocturne Silk-Cotton Shirt',
    },
    collection: {
      pt: 'Alfaiataria Escura',
      en: 'Dark Tailoring',
    },
    category: 'camisas',
    priceEur: 265,
    tag: 'new',
    colors: [
      {
        id: 'charcoal',
        name: { pt: 'Carvão Escuro', en: 'Deep Charcoal' },
        hex: '#26282A',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { XS: 3, S: 6, M: 7, L: 5, XL: 2 },
    images: {
      primary: '/src/assets/images/shirt_silk_nocturne_1795782037128.jpg',
      secondary: '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
      gallery: [
        '/src/assets/images/shirt_silk_nocturne_1795782037128.jpg',
        '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
      ],
      caption: {
        pt: '[FOTO: Camisa de carcela oculta em mistura de seda e algodão]',
        en: '[PHOTO: Concealed-placket tailored silk-cotton evening shirt]',
      },
    },
    description: {
      pt: 'Carcela oculta, botões de chifre fosco e fluidez controlada. Desenhada para transitar entre o palco à meia-noite e um jantar sem ruído.',
      en: 'Concealed placket, matte horn buttons, and controlled fluidity. Cut to move effortlessly from midnight soundcheck to quiet late-night dining.',
    },
    materialsAndCare: [
      {
        pt: '55% seda mulberry, 45% popelina de algodão egípcio.',
        en: '55% mulberry silk, 45% Egyptian cotton poplin.',
      },
      {
        pt: 'Limpeza a seco recomendada ou lavagem manual em água fria.',
        en: 'Dry clean recommended or cold hand wash.',
      },
    ],
    details: [
      {
        pt: 'Colarinho pontiagudo de entretela leve.',
        en: 'Sharp point collar with lightweight interlining.',
      },
      {
        pt: 'Punhos chanfrados com fecho duplo.',
        en: 'Mitred cuffs with dual button stance.',
      },
    ],
    relatedIds: ['lv-jacket-01', 'lv-belt-01', 'lv-tee-01'],
  },
  {
    id: 'lv-belt-01',
    slug: 'cinto-dupla-serpente-latao',
    sku: 'LV-AC-004',
    name: {
      pt: 'Cinto Couro & Latão Envelhecido',
      en: 'Vegetable Leather & Aged Brass Belt',
    },
    collection: {
      pt: 'Objetos & Couro',
      en: 'Objects & Leather',
    },
    category: 'acessorios',
    priceEur: 185,
    tag: null,
    colors: [
      {
        id: 'obsidian',
        name: { pt: 'Preto Obsidiana', en: 'Obsidian Black' },
        hex: '#0A0A0A',
      },
    ],
    sizes: ['80', '85', '90', '95', '100'],
    stock: { '80': 4, '85': 6, '90': 5, '95': 4, '100': 2 },
    images: {
      primary: '/src/assets/images/accessory_belt_leather_1795782036854.jpg',
      secondary: '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      gallery: [
        '/src/assets/images/accessory_belt_leather_1795782036854.jpg',
        '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      ],
      caption: {
        pt: '[FOTO: Cinto em sola curtida a taninos vegetais com fivela de latão escovado]',
        en: '[PHOTO: Vegetable-tanned full-grain belt with brushed brass buckle]',
      },
    },
    description: {
      pt: 'Tira única de couro maciço de 4 mm com pesponto manual em fio encerado e fivela de latão envelhecido moldada em exclusivo para a LowVenom.',
      en: 'Single 4mm slab of full-grain vegetable-tanned hide, hand-stitched with waxed linen thread and finished with a bespoke aged brass buckle.',
    },
    materialsAndCare: [
      {
        pt: '100% couro bovino de curtimento vegetal (35 mm de largura).',
        en: '100% vegetable-tanned bullhide (35mm width).',
      },
      {
        pt: 'Hidratar anualmente com bálsamo neutro.',
        en: 'Condition annually with neutral leather balm.',
      },
    ],
    details: [
      {
        pt: 'Acompanha bolsa de seda verde serpente e caixa rígida.',
        en: 'Presented with serpent-green silk dust bag and rigid box.',
      },
    ],
    relatedIds: ['lv-jacket-01', 'lv-coat-01', 'lv-tee-01'],
  },
  {
    id: 'lv-coat-01',
    slug: 'sobretudo-alfaiataria-la-pele',
    sku: 'LV-OW-005',
    name: {
      pt: 'Sobretudo Lã Fria & Mangas em Pele',
      en: 'Virgin Wool & Leather-Sleeve Coat',
    },
    collection: {
      pt: 'Alfaiataria Escura',
      en: 'Dark Tailoring',
    },
    category: 'casacos',
    priceEur: 1120,
    tag: 'limited',
    colors: [
      {
        id: 'obsidian',
        name: { pt: 'Preto Obsidiana', en: 'Obsidian Black' },
        hex: '#0A0A0A',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { XS: 1, S: 2, M: 3, L: 2, XL: 0 },
    images: {
      primary: '/src/assets/images/lookbook_editorial_duo_1795782037584.jpg',
      secondary: '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
      gallery: [
        '/src/assets/images/lookbook_editorial_duo_1795782037584.jpg',
        '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
        '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      ],
      caption: {
        pt: '[FOTO: Sobretudo comprido em lã virgem com mangas em cabedal]',
        en: '[PHOTO: Longline virgin wool tailored coat with calfskin sleeves]',
      },
    },
    description: {
      pt: 'A peça síntese da marca: corpo em lã virgem penteada com lapela clássica de smoking, mangas articuladas em pele macia e forro integral verde serpente.',
      en: 'The brand thesis in a single garment: combed virgin wool body with tailored lapels, articulated calfskin sleeves, and full serpent-green silk lining.',
    },
    materialsAndCare: [
      {
        pt: 'Corpo: 100% lã virgem. Mangas: 100% pele de cordeiro nappa.',
        en: 'Body: 100% virgin wool. Sleeves: 100% nappa lambskin.',
      },
      {
        pt: 'Limpeza exclusiva em lavandaria especializada.',
        en: 'Specialist dry clean only.',
      },
    ],
    details: [
      {
        pt: 'Produção limitada mediante numeração interna.',
        en: 'Limited numbered run with woven interior label.',
      },
    ],
    relatedIds: ['lv-jacket-01', 'lv-shirt-01', 'lv-belt-01'],
  },
  {
    id: 'lv-tee-02',
    slug: 't-shirt-alfaiataria-seda-verde',
    sku: 'LV-TS-006',
    name: {
      pt: 'T-Shirt Corte Puro · Preto Tinta',
      en: 'Pure Cut Tee · Ink Black',
    },
    collection: {
      pt: 'Essenciais Permanentes',
      en: 'Permanent Essentials',
    },
    category: 't-shirts',
    priceEur: 95,
    tag: null,
    colors: [
      {
        id: 'ink',
        name: { pt: 'Preto Tinta', en: 'Ink Black' },
        hex: '#231F20',
      },
      {
        id: 'serpent',
        name: { pt: 'Verde Serpente', en: 'Serpent Green' },
        hex: '#0F3D2E',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: { XS: 10, S: 15, M: 15, L: 10, XL: 6 },
    images: {
      primary: '/src/assets/images/tee_venom_heavy_1795782035443.jpg',
      secondary: '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
      gallery: [
        '/src/assets/images/tee_venom_heavy_1795782035443.jpg',
        '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
      ],
      caption: {
        pt: '[FOTO: T-shirt de uso diário com costura francesa nos ombros]',
        en: '[PHOTO: Everyday heavyweight jersey tee with reinforced shoulder seams]',
      },
    },
    description: {
      pt: 'Pensada para assentar sob casacos de cabedal sem criar volume excessivo. Malha compacta de 240 g/m² com caimento limpo e costura invisível na bainha.',
      en: 'Engineered to layer cleanly beneath leather outerwear without bulk. Compact 240gsm jersey with clean drape and blind-stitched hem.',
    },
    materialsAndCare: [
      {
        pt: '100% algodão Supima de fibra longa.',
        en: '100% long-staple Supima cotton.',
      },
      {
        pt: 'Lavar a frio com cores semelhantes.',
        en: 'Cold machine wash with similar tones.',
      },
    ],
    details: [
      {
        pt: 'Etiqueta de pescoço tecida em creme e ouro velho.',
        en: 'Woven neck label in warm cream and antique gold.',
      },
    ],
    relatedIds: ['lv-jacket-01', 'lv-shirt-01', 'lv-belt-01'],
  },
];

export const LOOKBOOK_FRAMES = [
  {
    id: 'look-01',
    image: '/src/assets/images/hero_lowvenom_campaign_1795782033980.jpg',
    title: { pt: 'Arcada de Lisboa — 19h40', en: 'Lisbon Arcade — 19:40' },
    caption: {
      pt: '[FOTO: Campanha Principal · Casaco Soberano em Cabedal]',
      en: '[PHOTO: Main Campaign · Sovereign Calfskin Jacket]',
    },
    productId: 'lv-jacket-01',
    span: 'lg:col-span-2 lg:row-span-2',
  },
  {
    id: 'look-02',
    image: '/src/assets/images/lookbook_editorial_duo_1795782037584.jpg',
    title: { pt: 'Silhueta de Inverno', en: 'Winter Silhouette' },
    caption: {
      pt: '[FOTO: Sobretudo Lã Fria & Mangas em Pele contra parede de cal]',
      en: '[PHOTO: Virgin Wool & Leather-Sleeve Coat against aged plaster]',
    },
    productId: 'lv-coat-01',
    span: 'lg:col-span-1 lg:row-span-2',
  },
  {
    id: 'look-03',
    image: '/src/assets/images/shirt_silk_nocturne_1795782037128.jpg',
    title: { pt: 'Luz Oblíqua', en: 'Oblique Light' },
    caption: {
      pt: '[FOTO: Camisa Noturna Seda & Algodão em ardósia]',
      en: '[PHOTO: Nocturne Silk-Cotton Shirt against slate]',
    },
    productId: 'lv-shirt-01',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 'look-04',
    image: '/src/assets/images/jacket_lining_detail_1795782035435.jpg',
    title: { pt: 'O Que Fica Por Dentro', en: 'What Lies Within' },
    caption: {
      pt: '[FOTO: Detalhe do forro verde serpente e botão gravado]',
      en: '[PHOTO: Serpent green jacquard lining & engraved snap detail]',
    },
    productId: 'lv-jacket-01',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 'look-05',
    image: '/src/assets/images/accessory_belt_leather_1795782036854.jpg',
    title: { pt: 'Basalto & Latão', en: 'Basalt & Brass' },
    caption: {
      pt: '[FOTO: Cinto em couro vegetal sobre pedra negra]',
      en: '[PHOTO: Vegetable-tanned belt coiled on raw basalt]',
    },
    productId: 'lv-belt-01',
    span: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 'look-06',
    image: '/src/assets/images/packaging_rigid_box_1795782036079.jpg',
    title: { pt: 'A Entrega', en: 'The Presentation' },
    caption: {
      pt: '[FOTO: Caixa rígida com filete dourado e etiqueta creme]',
      en: '[PHOTO: Rigid black box with gold hairline and cream hang-tag]',
    },
    productId: 'lv-tee-01',
    span: 'lg:col-span-2 lg:row-span-1',
  },
];
