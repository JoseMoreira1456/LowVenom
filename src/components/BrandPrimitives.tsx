import React, { useState } from 'react';
import { SerpentEmblem } from './Logo';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline-dark' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Botão LowVenom:
 * - Primário: fundo --lv-green (#0F3D2E), texto branco, borda dourada 1px; hover suave com filete dourado e micro-elevação.
 * - Secundário: contorno branco/creme, texto branco; hover inverte.
 * - Cantos retos ou raio mínimo (2px).
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs tracking-[0.12em]',
    md: 'px-6 py-3 text-xs sm:text-sm tracking-[0.12em]',
    lg: 'px-8 py-3.5 text-sm tracking-[0.14em]',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#0F3D2E] text-white border border-[#B38B3E]/70 hover:border-[#B38B3E] hover:bg-[#134B39] hover:-translate-y-[1px] active:translate-y-0',
    secondary:
      'bg-transparent text-white border border-[#F4EFE3]/75 hover:bg-[#F4EFE3] hover:text-[#231F20] hover:border-[#F4EFE3]',
    'outline-dark':
      'bg-transparent text-[#231F20] border border-[#231F20]/70 hover:bg-[#231F20] hover:text-[#F4EFE3]',
    ghost:
      'bg-transparent text-[#F4EFE3] border border-transparent hover:border-[#B38B3E]/50 hover:text-[#B38B3E]',
  }[variant];

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2.5 rounded-[2px] font-sans-ui font-medium uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer disabled:opacity-45 disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
};

interface GoldFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Moldura dupla de filete dourado fino (1px, afastamento de ~10px),
 * inspirada na etiqueta pendente e na caixa rígida do Manual LowVenom.
 */
export const GoldFrame: React.FC<GoldFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
}) => (
  <div className={`relative border border-[#B38B3E]/75 p-2.5 sm:p-3 ${className}`}>
    <div className={`border border-[#B38B3E]/40 h-full ${innerClassName}`}>{children}</div>
  </div>
);

/**
 * Divisor editorial: linha dourada de 1px com o símbolo das duas serpentes ao centro.
 */
export const Divider: React.FC<{ className?: string; tone?: 'dark' | 'cream' }> = ({
  className = '',
  tone = 'dark',
}) => (
  <div className={`flex items-center justify-center gap-4 w-full ${className}`} aria-hidden="true">
    <span className="h-[1px] flex-1 bg-[#B38B3E]/40" />
    <span
      className={`inline-flex items-center justify-center w-6 h-6 ${
        tone === 'cream' ? 'bg-[#F4EFE3]' : 'bg-[#0A0A0A]'
      }`}
    >
      <SerpentEmblem
        fill="#0F3D2E"
        stroke="#B38B3E"
        strokeWidth={0.45}
        eyeFill={tone === 'cream' ? '#FFFFFF' : '#0A0A0A'}
        crossoverStroke={tone === 'cream' ? '#FCFCFC' : '#0A0A0A'}
        className="w-5 h-5"
      />
    </span>
    <span className="h-[1px] flex-1 bg-[#B38B3E]/40" />
  </div>
);

interface SafeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Imagem resiliente com fallback CSS/SVG caso falhe o carregamento (Zero-Broken-Image Policy).
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  caption,
  className = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#121111] border border-[#B38B3E]/30 p-6 text-center ${className}`}
      >
        <SerpentEmblem
          fill="#0F3D2E"
          stroke="#B38B3E"
          strokeWidth={0.45}
          eyeFill="#121111"
          crossoverStroke="#121111"
          className="w-12 h-12 mb-3 opacity-70"
        />
        <span className="font-editorial italic text-sm text-[#F4EFE3]/80 max-w-xs">
          {caption || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
