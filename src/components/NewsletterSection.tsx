import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Button, GoldFrame } from './BrandPrimitives';
import { trackEvent } from '../utils/analytics';

export const NewsletterForm: React.FC<{ onSuccess?: () => void; compact?: boolean }> = ({
  onSuccess,
  compact = false,
}) => {
  const { t, navigate } = useStore();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState(''); // Proteção anti-spam
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      // Bot detetado silenciosamente
      setStatus('success');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMsg(t.newsletter.errorEmail);
      return;
    }
    if (!consent) {
      setStatus('error');
      setErrorMsg(t.newsletter.errorConsent);
      return;
    }

    setStatus('success');
    setErrorMsg('');
    trackEvent('newsletter_signup', { source: compact ? 'modal' : 'section' });
    if (onSuccess) onSuccess();
  };

  if (status === 'success') {
    return (
      <div className="flex items-center justify-center gap-3 py-4 text-[#F4EFE3] border border-[#B38B3E]/40 px-4">
        <Check className="w-4 h-4 text-[#B38B3E] shrink-0" />
        <span className="font-editorial italic text-lg">{t.newsletter.success}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-xl mx-auto">
      {/* Campo honeypot invisível para proteção anti-spam */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="lv-website-hp">Website</label>
        <input
          id="lv-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <label htmlFor="newsletter-email" className="sr-only">
          {t.newsletter.placeholder}
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.newsletter.placeholder}
          className="flex-1 bg-[#121111] border border-[#B38B3E]/45 focus:border-[#B38B3E] px-4 py-3 text-sm text-white placeholder:text-[#9D9E9E] rounded-[2px] outline-none transition-colors"
        />
        <Button type="submit" variant="primary" className="sm:w-auto w-full">
          {t.newsletter.submit}
        </Button>
      </div>

      <label className="mt-4 flex items-start gap-3 text-left cursor-pointer select-none">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 w-4 h-4 accent-[#0F3D2E] border border-[#B38B3E] rounded-none shrink-0"
        />
        <span className="text-xs text-[#9D9E9E] leading-relaxed">
          {t.newsletter.consent}{' '}
          <button
            type="button"
            onClick={() => navigate('/legal/privacidade')}
            className="text-[#F4EFE3] underline underline-offset-4 decoration-[#B38B3E]/60 hover:text-[#B38B3E] cursor-pointer"
          >
            RGPD
          </button>
        </span>
      </label>

      {status === 'error' && errorMsg && (
        <p role="alert" className="mt-3 text-xs text-[#F4EFE3] border-l border-[#B38B3E] pl-3">
          {errorMsg}
        </p>
      )}
    </form>
  );
};

export const NewsletterSection: React.FC = () => {
  const { t } = useStore();
  return (
    <section className="bg-[#0A0A0A] py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        <GoldFrame innerClassName="px-6 py-12 sm:px-14 sm:py-16 text-center bg-[#0A0A0A]">
          <h2 className="font-rocker text-3xl sm:text-4xl text-white mb-3">
            {t.newsletter.title}
          </h2>
          <p className="font-editorial italic text-lg sm:text-xl text-[#F4EFE3]/85 max-w-lg mx-auto mb-8">
            {t.newsletter.body}
          </p>
          <NewsletterForm />
        </GoldFrame>
      </div>
    </section>
  );
};

/**
 * Modal de Newsletter com ativação controlada:
 * Nunca aparece à entrada; apenas após >= 12s na sessão e scroll significativo (>55%), uma vez por sessão.
 */
export const DelayedNewsletterModal: React.FC = () => {
  const { t } = useStore();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const SESSION_KEY = 'lowvenom_nl_modal_shown';
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      return;
    }

    let elapsed = false;
    let scrolledDeep = false;

    const timer = window.setTimeout(() => {
      elapsed = true;
      if (scrolledDeep) trigger();
    }, 12000);

    const trigger = () => {
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setOpen(true);
    };

    const onScroll = () => {
      const ratio =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (ratio >= 0.58) {
        scrolledDeep = true;
        if (elapsed) trigger();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      role="dialog"
      aria-modal="true"
      aria-label={t.newsletter.title}
    >
      <div className="relative w-full max-w-lg bg-[#0A0A0A]">
        <GoldFrame innerClassName="p-8 sm:p-10 text-center bg-[#0A0A0A]">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.nav.close}
            className="absolute top-5 right-5 p-2 text-[#9D9E9E] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <h3 className="font-rocker text-3xl text-white mb-2">{t.newsletter.title}</h3>
          <p className="font-editorial italic text-lg text-[#F4EFE3]/85 mb-6">
            {t.newsletter.body}
          </p>
          <NewsletterForm compact onSuccess={() => window.setTimeout(() => setOpen(false), 1800)} />
        </GoldFrame>
      </div>
    </div>
  );
};
