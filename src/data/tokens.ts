/**
 * LowVenom — Ficheiro Central de Design Tokens
 * Manual de Identidade "Rock & Elegance"
 */

export const LV_TOKENS = {
  colors: {
    green: '#0F3D2E',       // Verde Serpente — cor de marca, blocos de destaque, CTAs primários
    greenDeep: '#09271D',   // Tom profundo para marca de água e estados hover
    gold: '#B38B3E',        // Dourado Velho — apenas filetes 1px, molduras duplas, ícones e sublinhados
    ink: '#231F20',         // Preto Tinta — texto em fundo creme, superfícies secundárias
    black: '#0A0A0A',       // Preto Profundo — fundo principal escuro
    surface: '#121111',     // Superfície escura de cartões
    white: '#FFFFFF',       // Branco — texto primário em fundo escuro
    cream: '#F4EFE3',       // Creme — fundo claro quente (etiquetas, manifesto, secções alternadas)
    grey: '#9D9E9E',        // Cinza — texto secundário em fundo escuro
    amber: '#F7AA47',       // Âmbar — exclusivo para variante monocromática do logo em merch (nunca UI)
  },
  typography: {
    display: "'New Rocker', Georgia, serif",
    editorial: "'Cormorant Garamond', Georgia, serif",
    sans: "'Manrope', system-ui, -apple-system, sans-serif",
  },
  radii: {
    none: '0px',
    sharp: '2px',
    soft: '4px',
  },
  motion: {
    durationFast: 0.2,
    durationEditorial: 0.55,
    easeSilk: [0.16, 1, 0.3, 1] as const,
  },
  logoRules: {
    minHorizontalWidthPx: 76,
    minVerticalHeightPx: 60,
    minClearSpaceRatio: 'height-of-L',
  },
} as const;
