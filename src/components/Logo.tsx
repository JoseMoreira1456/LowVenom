import React from 'react';

export type LogoVariant = 'horizontal' | 'vertical' | 'symbol';
export type LogoTone =
  | 'color'       // Símbolo verde+dourado, texto preto (para fundos claros: creme/branco)
  | 'light'       // Símbolo verde+dourado, texto branco/creme (para fundos escuros: preto/preto tinta)
  | 'dark'        // Alias explícito de 'color' para fundos claros
  | 'mono-black'  // Monocromático preto tinta (#231F20)
  | 'mono-white'  // Monocromático branco (#FFFFFF)
  | 'mono-grey'   // Monocromático cinza (#9D9E9E)
  | 'mono-amber'; // EXCLUSIVO para merch/t-shirts conforme manual (#F7AA47)

interface LogoProps {
  variant?: LogoVariant;
  tone?: LogoTone;
  className?: string;
  /** Ativa a animação única do traço SVG no hero (respeita prefers-reduced-motion) */
  animateDraw?: boolean;
  /** Remove a margem de segurança automática apenas para marcadores decorativos de água */
  isWatermark?: boolean;
  ariaLabel?: string;
}

/**
 * Traçados vetoriais oficiais do emblema das duas serpentes entrelaçadas ("L" + "V"),
 * extraídos diretamente do Manual de Identidade Visual LowVenom (Secções 4, 7 e 8).
 * ViewBox normalizado: 0 0 100 110.44
 */
const PATH_LEFT_HEAD =
  'M34.41 5.10C32.53 2.89 30.38 0.50 27.30 0.26C24.40 0.03 21.94 1.55 20.33 3.89C20.72 2.63 21.35 1.44 21.87 0.23C21.87 0.23 19.59 1.65 17.02 1.86C14.46 2.08 7.84 0.09 3.92 0.15C0.00 0.21 3.63 8.09 4.86 9.55C6.08 11.01 8.80 7.73 8.80 7.73C14.04 5.01 19.86 11.36 24.30 13.03C26.45 13.83 28.94 14.00 30.98 12.95C32.75 12.04 33.99 10.33 35.69 9.29C40.43 6.42 46.27 10.05 50.23 12.69C50.23 12.69 51.32 10.98 48.33 8.92C45.33 6.87 39.38 3.91 37.52 3.48C35.67 3.05 32.65 3.51 32.65 3.51Z';

const PATH_LEFT_DETAILS = [
  'M16.41 10.29L14.26 9.46C14.26 9.46 11.64 12.30 12.86 13.76C14.09 15.21 15.69 16.73 15.69 16.73C15.45 16.21 15.22 15.66 15.08 15.11C14.67 13.57 15.89 11.70 16.41 10.29Z',
  'M10.85 8.99L9.38 8.65C9.38 8.65 7.93 11.44 8.33 13.09C8.73 14.75 11.10 17.35 11.10 17.35C11.10 17.35 10.78 16.01 11.01 13.33C11.24 10.65 11.62 9.16 11.62 9.16Z',
  'M14.86 21.49C16.42 23.64 18.28 25.64 19.47 28.04C20.47 30.05 20.79 32.32 21.32 34.48C21.32 34.48 22.28 33.63 22.34 33.55C22.73 33.02 22.81 32.30 22.75 31.65C22.55 29.28 21.31 26.85 19.83 25.03C18.56 23.48 16.71 22.23 14.86 21.49Z',
  'M18.21 36.10C18.21 36.10 18.40 36.93 17.00 37.91C15.60 38.88 13.37 38.40 13.37 38.40C14.32 39.32 17.49 40.08 18.94 39.15C20.46 38.19 20.89 36.33 20.89 36.33Z',
  'M24.40 36.37L22.54 35.94C22.54 35.94 20.22 40.87 18.57 41.26C18.57 41.26 18.96 42.92 21.05 40.67C23.14 38.42 24.40 36.37 24.40 36.37Z',
];

const PATH_LEFT_EYE =
  'M27.88 4.22C27.15 3.89 26.48 4.32 25.81 4.58C24.94 4.92 24.03 4.99 23.12 5.18C23.00 5.20 22.87 5.24 22.82 5.36C22.77 5.48 22.87 5.62 22.96 5.72C23.96 6.73 25.51 7.03 26.93 6.90C28.28 6.78 29.74 6.40 31.01 5.91C30.99 5.39 30.37 4.90 29.86 4.80C29.05 4.64 27.78 4.19 27.78 4.19Z';

const PATH_LEFT_BODY =
  'M99.69 105.02C98.67 105.12 97.71 105.21 96.79 105.28C95.87 105.36 94.98 105.40 94.11 105.40C92.43 105.40 90.77 105.27 89.14 105.02C87.51 104.76 85.82 104.33 84.06 103.72C82.30 103.10 80.43 102.31 78.44 101.35C76.45 100.38 74.29 99.18 71.94 97.75C60.62 89.82 58.29 75.66 58.92 62.75C59.26 55.69 60.25 48.67 60.35 41.60C60.43 35.82 60.75 27.85 57.62 22.77C56.07 20.24 53.74 18.25 51.27 16.66C50.52 16.17 42.76 12.79 42.76 12.74C38.41 11.36 32.14 13.76 29.61 17.52C26.93 21.51 27.39 26.88 26.72 31.44C26.05 35.97 21.45 42.32 21.45 42.32C27.07 44.40 31.65 39.25 33.66 34.67C35.81 29.76 36.46 24.41 38.66 19.47C38.75 22.58 39.67 25.57 41.33 28.20C42.77 30.48 44.50 32.00 45.25 34.72C48.01 44.71 45.59 53.92 42.42 63.43C42.42 63.43 36.85 77.50 45.99 90.57C47.36 92.53 49.06 94.46 51.16 96.32C58.74 103.06 69.48 110.44 79.97 110.44C82.72 110.44 85.78 110.19 89.14 109.68C92.51 109.17 96.13 107.95 100.00 106.01Z';

const PATH_RIGHT_HEAD_SEGMENTS = [
  'M69.10 5.71C70.04 6.45 71.16 6.91 72.38 6.89C72.46 6.89 72.72 6.92 72.79 6.87C71.59 7.76 69.93 8.69 68.38 8.44C66.78 8.18 65.40 6.61 65.53 4.96C65.55 4.73 65.58 4.50 65.63 4.26C65.68 4.04 65.79 3.77 65.78 3.55C65.61 3.64 65.45 3.86 65.32 4.01C65.06 4.31 64.82 4.63 64.60 4.96C64.03 5.85 63.62 6.87 63.58 7.94C63.57 8.29 63.60 8.65 63.67 8.99C64.28 12.03 68.84 13.55 71.88 14.16C74.92 14.77 77.65 15.68 78.26 15.38C78.87 15.07 79.44 13.91 80.06 13.88L80.06 3.64C80.06 3.63 79.42 3.48 79.39 3.47C78.79 3.30 78.20 3.08 77.63 2.82C77.02 2.54 76.44 2.23 75.88 1.85C75.33 1.47 74.78 1.06 74.18 0.74C74.12 0.71 74.06 0.68 74.00 0.65C72.76 0.07 71.29 0.00 69.98 0.41C68.88 0.75 67.77 1.54 67.53 2.74C67.45 3.17 67.50 3.61 67.66 4.01C67.86 4.50 68.22 4.92 68.60 5.29C68.76 5.44 68.93 5.58 69.10 5.71Z',
  'M64.58 12.35C64.58 12.47 64.92 12.71 65.01 12.78C65.18 12.93 65.37 13.06 65.57 13.18C65.99 13.44 66.44 13.66 66.89 13.86C67.42 14.09 67.97 14.30 68.53 14.47C68.55 14.47 68.64 15.41 68.65 15.48C68.78 16.16 68.98 16.82 69.24 17.47C69.75 18.78 70.45 20.01 71.18 21.22C71.86 22.37 72.73 23.41 73.39 24.57C73.69 25.11 73.94 25.69 74.18 26.26C74.56 27.15 74.86 28.01 74.93 28.99C74.98 29.61 74.99 30.26 74.92 30.88C74.36 29.67 73.79 28.47 73.23 27.27C72.14 24.95 71.17 22.42 69.45 20.48C68.54 19.45 67.43 18.63 66.49 17.64C65.94 17.06 65.44 16.42 65.10 15.70C64.59 14.65 64.57 13.50 64.58 12.35Z',
  'M71.15 15.44L74.31 16.29C74.31 16.29 74.31 19.94 75.22 21.76C76.13 23.59 76.44 24.19 76.44 24.19C76.44 24.19 74.92 22.99 74.00 21.62C73.32 20.59 72.72 19.50 72.23 18.37C71.98 17.81 71.76 17.23 71.58 16.65C71.50 16.40 71.41 16.15 71.32 15.90C71.30 15.85 71.20 15.45 71.15 15.44Z',
  'M75.52 26.10C75.52 26.10 76.13 28.23 77.96 28.84C79.78 29.44 80.06 29.44 80.06 29.44L80.06 31.79C79.53 31.57 79.00 31.32 78.48 31.07C77.97 30.82 77.47 30.61 77.04 30.25C75.81 29.25 75.76 27.55 75.52 26.10Z',
  'M91.05 5.71C90.11 6.45 88.99 6.91 87.77 6.89C87.68 6.89 87.43 6.92 87.36 6.87C88.56 7.76 90.22 8.69 91.77 8.44C93.37 8.18 94.75 6.61 94.62 4.96C94.60 4.73 94.56 4.50 94.52 4.26C94.47 4.04 94.36 3.77 94.37 3.55C94.54 3.64 94.70 3.86 94.82 4.01C95.09 4.31 95.33 4.63 95.54 4.96C96.12 5.85 96.53 6.87 96.57 7.94C96.58 8.29 96.55 8.65 96.48 8.99C95.87 12.03 91.31 13.55 88.27 14.16C85.23 14.77 82.50 15.68 81.89 15.38C81.28 15.07 80.71 13.91 80.08 13.88L80.08 3.64C80.08 3.63 80.73 3.48 80.76 3.47C81.36 3.30 81.95 3.08 82.52 2.82C83.13 2.54 83.71 2.23 84.26 1.85C84.82 1.47 85.36 1.06 85.97 0.74C86.03 0.71 86.09 0.68 86.15 0.65C87.39 0.07 88.86 0.00 90.16 0.41C91.27 0.75 92.38 1.54 92.62 2.74C92.70 3.17 92.65 3.61 92.49 4.01C92.28 4.50 91.93 4.92 91.54 5.29C91.38 5.44 91.22 5.58 91.05 5.71Z',
  'M95.57 12.35C95.57 12.47 95.22 12.71 95.14 12.78C94.96 12.93 94.77 13.06 94.58 13.18C94.16 13.44 93.71 13.66 93.26 13.86C92.73 14.09 92.18 14.30 91.62 14.47C91.59 14.47 91.51 15.41 91.50 15.48C91.37 16.16 91.16 16.82 90.91 17.47C90.39 18.78 89.70 20.01 88.97 21.22C88.28 22.37 87.42 23.41 86.76 24.57C86.45 25.11 86.21 25.69 85.97 26.26C85.59 27.15 85.29 28.01 85.21 28.99C85.17 29.61 85.16 30.26 85.23 30.88C85.79 29.67 86.35 28.47 86.92 27.27C88.01 24.95 88.98 22.42 90.69 20.48C91.60 19.45 92.71 18.63 93.66 17.64C94.21 17.06 94.70 16.42 95.05 15.70C95.56 14.65 95.57 13.50 95.57 12.35Z',
  'M89.00 15.44L85.84 16.29C85.84 16.29 85.84 19.94 84.93 21.76C84.02 23.59 83.71 24.19 83.71 24.19C83.71 24.19 85.23 22.99 86.14 21.62C86.83 20.59 87.43 19.50 87.92 18.37C88.17 17.81 88.38 17.23 88.57 16.65C88.65 16.40 88.74 16.15 88.83 15.90C88.85 15.85 88.94 15.45 89.00 15.44Z',
  'M84.62 26.10C84.62 26.10 84.02 28.23 82.19 28.84C80.37 29.44 80.08 29.44 80.08 29.44L80.08 31.79C80.62 31.57 81.15 31.32 81.67 31.07C82.17 30.82 82.67 30.61 83.11 30.25C84.34 29.25 84.38 27.55 84.62 26.10Z',
];

const PATH_RIGHT_EYES = [
  'M77.84 12.96C77.62 13.01 77.41 12.96 77.19 12.95C76.61 12.94 76.15 12.71 75.71 12.35C75.68 12.32 75.44 12.84 75.44 12.88C75.36 13.29 75.79 13.40 76.12 13.38C76.70 13.36 77.30 13.19 77.84 12.96Z',
  'M82.31 12.96C82.53 13.01 82.74 12.96 82.96 12.95C83.53 12.94 84.00 12.71 84.44 12.35C84.47 12.32 84.70 12.84 84.71 12.88C84.78 13.29 84.36 13.40 84.03 13.38C83.45 13.36 82.85 13.19 82.31 12.96Z',
];

const PATH_RIGHT_BODY_CROSSOVER =
  'M92.13 20.48C90.41 22.41 89.45 24.96 88.36 27.27C87.79 28.47 87.23 29.68 86.67 30.88L84.62 33.23L84.62 28.98C84.38 30.42 84.34 32.12 83.11 33.13C82.67 33.49 82.18 33.70 81.67 33.94C81.15 34.19 80.62 34.44 80.06 34.67C79.53 34.44 79.00 34.19 78.48 33.94C77.97 33.70 77.47 33.49 77.04 33.13C75.81 32.12 75.76 30.42 75.52 28.98L75.43 33.09L73.48 30.88C72.92 29.68 72.36 28.47 71.79 27.27C70.70 24.96 69.73 22.41 68.01 20.48L67.72 20.16C69.81 25.42 72.08 30.64 73.50 36.14C74.90 41.59 73.34 46.73 72.30 52.10C70.66 60.52 69.00 68.95 67.31 77.37C66.88 79.49 66.35 81.68 64.42 82.94C64.34 82.99 64.26 83.04 64.16 83.04C64.05 83.04 63.95 82.95 63.87 82.87C61.09 80.18 60.71 76.28 59.85 72.71C59.18 69.90 58.50 67.09 57.83 64.29C57.05 61.05 56.26 57.80 55.60 54.53C55.02 51.62 54.51 48.64 53.09 46.03C51.49 43.08 48.79 40.81 45.74 39.42C42.69 38.02 39.30 37.48 35.94 37.50C37.97 37.98 39.33 39.87 40.36 41.69C42.28 45.07 43.72 48.71 45.00 52.38C47.64 59.91 49.67 67.66 51.06 75.52C51.55 78.29 51.99 81.14 53.43 83.55C54.93 86.04 57.36 87.81 59.84 89.32C61.51 90.34 63.40 91.30 65.32 90.96C66.33 90.79 67.25 90.26 68.09 89.68C70.75 87.85 72.94 85.36 74.43 82.50C76.19 79.12 76.62 74.38 77.47 70.66C78.38 66.69 79.55 62.53 79.90 58.47C80.23 54.64 81.19 51.04 83.04 47.61C83.94 45.94 85.04 44.29 85.50 42.43C86.01 40.42 85.06 38.47 85.55 36.48C85.90 35.05 87.30 33.74 88.20 32.57C90.27 29.88 92.76 26.74 92.76 23.16Z';

export const SerpentEmblem: React.FC<{
  fill: string;
  stroke: string;
  strokeWidth?: number;
  eyeFill?: string;
  crossoverStroke?: string;
  isMono?: boolean;
  className?: string;
  animateDraw?: boolean;
}> = ({
  fill,
  stroke,
  strokeWidth = 0.42,
  eyeFill = '#0A0A0A',
  crossoverStroke = '#0A0A0A',
  isMono = false,
  className = '',
  animateDraw = false,
}) => {
  const drawClass = animateDraw ? 'lv-serpent-draw' : '';

  return (
    <svg
      viewBox="0 0 100 110.44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Corpo principal da serpente esquerda (forma o traço L e a cauda curva inferior) */}
      <path
        d={PATH_LEFT_BODY}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        className={drawClass}
      />

      {/* Cabeça de perfil esquerdo & detalhes anatómicos */}
      <path
        d={PATH_LEFT_HEAD}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        className={drawClass}
      />
      {PATH_LEFT_DETAILS.map((d, i) => (
        <path
          key={`ld-${i}`}
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          className={drawClass}
        />
      ))}
      <path
        d={PATH_LEFT_EYE}
        fill={eyeFill}
        stroke={isMono ? 'none' : stroke}
        strokeWidth={isMono ? 0 : strokeWidth}
        strokeLinejoin="round"
      />

      {/* Cobra frontal simétrica (capuz, escamas e olhos) */}
      {PATH_RIGHT_HEAD_SEGMENTS.map((d, i) => (
        <path
          key={`rh-${i}`}
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          className={drawClass}
        />
      ))}
      {PATH_RIGHT_EYES.map((d, i) => (
        <path
          key={`re-${i}`}
          d={d}
          fill={isMono ? eyeFill : fill}
          stroke={isMono ? 'none' : stroke}
          strokeWidth={isMono ? 0 : strokeWidth}
          strokeLinejoin="round"
        />
      ))}

      {/* Separação subtil no cruzamento entre as duas serpentes */}
      <path
        d={PATH_RIGHT_BODY_CROSSOVER}
        fill="none"
        stroke={crossoverStroke}
        strokeWidth={isMono ? 0.95 : 1.05}
        strokeLinejoin="round"
      />
      <path
        d={PATH_RIGHT_BODY_CROSSOVER}
        fill={fill}
        stroke={isMono ? 'none' : stroke}
        strokeWidth={isMono ? 0 : strokeWidth}
        strokeLinejoin="round"
        className={drawClass}
      />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  tone = 'light',
  className = '',
  animateDraw = false,
  isWatermark = false,
  ariaLabel = 'LowVenom — Rock & Elegance',
}) => {
  // Resolução de cores conforme regras do Manual (Secções 7 e 8)
  const palette = (() => {
    switch (tone) {
      case 'color':
      case 'dark':
        return {
          serpentFill: '#0F3D2E',
          serpentStroke: '#B38B3E',
          eyeFill: '#FFFFFF',
          crossoverStroke: '#FCFCFC',
          wordmark: '#231F20',
          signature: '#231F20',
          isMono: false,
        };
      case 'light':
        return {
          serpentFill: '#0F3D2E',
          serpentStroke: '#B38B3E',
          eyeFill: '#0A0A0A',
          crossoverStroke: '#0A0A0A',
          wordmark: '#FFFFFF',
          signature: '#F4EFE3',
          isMono: false,
        };
      case 'mono-black':
        return {
          serpentFill: '#231F20',
          serpentStroke: 'none',
          eyeFill: '#FFFFFF',
          crossoverStroke: '#FFFFFF',
          wordmark: '#231F20',
          signature: '#231F20',
          isMono: true,
        };
      case 'mono-white':
        return {
          serpentFill: '#FFFFFF',
          serpentStroke: 'none',
          eyeFill: '#0A0A0A',
          crossoverStroke: '#0A0A0A',
          wordmark: '#FFFFFF',
          signature: '#FFFFFF',
          isMono: true,
        };
      case 'mono-grey':
        return {
          serpentFill: '#9D9E9E',
          serpentStroke: 'none',
          eyeFill: '#0A0A0A',
          crossoverStroke: '#0A0A0A',
          wordmark: '#9D9E9E',
          signature: '#9D9E9E',
          isMono: true,
        };
      case 'mono-amber':
        return {
          serpentFill: '#F7AA47',
          serpentStroke: 'none',
          eyeFill: '#0A0A0A',
          crossoverStroke: '#0A0A0A',
          wordmark: '#F7AA47',
          signature: '#F7AA47',
          isMono: true,
        };
    }
  })();

  if (variant === 'symbol') {
    return (
      <div
        className={`inline-flex items-center justify-center select-none ${
          isWatermark ? '' : 'p-2'
        } ${className}`}
        aria-label={isWatermark ? undefined : ariaLabel}
        aria-hidden={isWatermark || undefined}
      >
        <SerpentEmblem
          fill={isWatermark ? 'rgba(15, 61, 46, 0.35)' : palette.serpentFill}
          stroke={palette.serpentStroke}
          strokeWidth={isWatermark ? 0.65 : 0.44}
          eyeFill={palette.eyeFill}
          crossoverStroke={isWatermark ? 'rgba(10, 10, 10, 0.6)' : palette.crossoverStroke}
          isMono={palette.isMono}
          animateDraw={animateDraw}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (variant === 'vertical') {
    // Regra do Manual Secção 4 & 6: altura mínima >= 60px; Margem de segurança >= altura do "L"
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className={`inline-flex flex-col items-center justify-center select-none min-h-[60px] px-[1em] py-[0.95em] ${className}`}
      >
        <SerpentEmblem
          fill={palette.serpentFill}
          stroke={palette.serpentStroke}
          eyeFill={palette.eyeFill}
          crossoverStroke={palette.crossoverStroke}
          isMono={palette.isMono}
          className="w-[3.4em] h-[3.75em] mb-[0.35em]"
          animateDraw={animateDraw}
        />
        <span
          className="font-rocker leading-none tracking-[0.02em] whitespace-nowrap"
          style={{ color: palette.wordmark, fontSize: '1.35em' }}
        >
          LowVenom
        </span>
        <span
          className="font-editorial italic font-semibold tracking-[0.09em] leading-none mt-[0.35em] whitespace-nowrap"
          style={{ color: palette.signature, fontSize: '0.52em' }}
        >
          ROCK &amp; ELEGANCE
        </span>
      </div>
    );
  }

  // Versão Principal (Horizontal): largura mínima >= 76px; Margem de segurança >= altura do "L"
  // Conforme o Manual (Secção 4), a cauda inferior da serpente avança sob o "L" de LowVenom.
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`inline-flex items-end select-none min-w-[76px] px-[0.95em] py-[0.7em] ${className}`}
    >
      <SerpentEmblem
        fill={palette.serpentFill}
        stroke={palette.serpentStroke}
        eyeFill={palette.eyeFill}
        crossoverStroke={palette.crossoverStroke}
        isMono={palette.isMono}
        className="w-[2.55em] h-[2.82em] shrink-0"
        animateDraw={animateDraw}
      />
      <div className="flex flex-col items-start leading-none -ml-[0.26em] pb-[0.14em]">
        <span
          className="font-rocker leading-none tracking-[0.015em] whitespace-nowrap"
          style={{ color: palette.wordmark, fontSize: '1.3em' }}
        >
          LowVenom
        </span>
        <span
          className="font-editorial italic font-semibold tracking-[0.08em] leading-none mt-[0.22em] ml-[1.95em] whitespace-nowrap"
          style={{ color: palette.signature, fontSize: '0.5em' }}
        >
          ROCK &amp; ELEGANCE
        </span>
      </div>
    </div>
  );
};
