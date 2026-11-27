import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Button } from './BrandPrimitives';

export const CookieBanner: React.FC = () => {
  const { t, cookieConsent, updateCookieConsent, navigate } = useStore();
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  if (cookieConsent.decided) return null;

  return (
    <div
      role="region"
      aria-label={t.cookies.title}
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-40 bg-[#0A0A0A] border border-[#B38B3E]/70 p-5 sm:p-6 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-editorial font-semibold text-xl text-[#F4EFE3]">{t.cookies.title}</h2>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-xs text-[#B38B3E] underline underline-offset-4 cursor-pointer shrink-0"
        >
          {expanded ? '−' : '+'} {t.cookies.savePrefs}
        </button>
      </div>

      <p className="mt-2 text-xs text-[#9D9E9E] leading-relaxed">
        {t.cookies.body}{' '}
        <button
          type="button"
          onClick={() => navigate('/legal/cookies')}
          className="text-[#F4EFE3] underline underline-offset-2 cursor-pointer"
        >
          {t.footer.colLegal}
        </button>
      </p>

      {expanded && (
        <div className="mt-4 pt-3 border-t border-[#B38B3E]/25 flex flex-col gap-3 text-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[#F4EFE3] font-medium">{t.cookies.essential}</p>
              <p className="text-[#9D9E9E]">{t.cookies.essentialDesc}</p>
            </div>
            <input type="checkbox" checked disabled className="mt-1 accent-[#0F3D2E]" />
          </div>

          <label className="flex items-start justify-between gap-3 cursor-pointer">
            <div>
              <p className="text-[#F4EFE3] font-medium">{t.cookies.analytics}</p>
              <p className="text-[#9D9E9E]">{t.cookies.analyticsDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="mt-1 accent-[#0F3D2E]"
            />
          </label>

          <label className="flex items-start justify-between gap-3 cursor-pointer">
            <div>
              <p className="text-[#F4EFE3] font-medium">{t.cookies.marketing}</p>
              <p className="text-[#9D9E9E]">{t.cookies.marketingDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="mt-1 accent-[#0F3D2E]"
            />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button
          size="sm"
          variant="primary"
          onClick={() => updateCookieConsent(true, true)}
        >
          {t.cookies.acceptAll}
        </Button>
        {expanded ? (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => updateCookieConsent(analytics, marketing)}
          >
            {t.cookies.savePrefs}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => updateCookieConsent(false, false)}
          >
            {t.cookies.rejectOptional}
          </Button>
        )}
      </div>
    </div>
  );
};
