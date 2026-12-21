import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { LocaleSelection, siteConfig } from '../data/siteConfig';
import { getActiveShortBadge } from '../lib/locale';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  locale: LocaleSelection;
  onSelectLocale: (next: LocaleSelection) => void;
  drawerOpen: boolean;
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Header: React.FC<HeaderProps> = ({
  locale,
  onSelectLocale,
  drawerOpen,
  setDrawerOpen,
}) => {
  const { lang } = locale;
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen, setDrawerOpen]);

  const whatsappHref = buildWhatsAppUrl({
    locale,
    intent: 'geral',
  });

  const activeBadge = getActiveShortBadge(locale);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#040406]/78 backdrop-blur-2xl">
        {/* Subtle scroll-progress hairline linked directly to scrolling */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-emerald-400/70 via-amber-300 to-amber-400"
        />
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          {/* Abbreviated INTEGRA Brand */}
          <a
            href="#"
            className="inline-flex items-center shrink-0 rounded-lg py-1"
            aria-label="INTEGRA — Início"
          >
            <BrandLogo className="h-6 sm:h-7 w-auto" />
          </a>

          {/* Clean Desktop Navigation */}
          <nav
            aria-label={lang === 'pt' ? 'Navegação principal' : 'Primary navigation'}
            className="hidden lg:flex items-center gap-8"
          >
            {siteConfig.navigation.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm font-medium text-[#ECECF4] transition-colors hover:text-white"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          {/* Right Actions: White WhatsApp CTA + Discreet Region/Menu Trigger */}
          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs sm:text-[13px] font-semibold text-[#040406] transition-all hover:bg-[#E6E6EC]"
            >
              <span className="hidden sm:inline">
                {siteConfig.navigation.headerWhatsappCta[lang]}
              </span>
              <span className="sm:hidden">WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>

            <button
              ref={triggerBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="integra-side-drawer"
              aria-label={siteConfig.navigation.drawerTriggerLabel[lang]}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-3 py-2 text-xs font-medium text-[#E6E6EC] transition-colors hover:border-white/25 hover:bg-white/[0.07] hover:text-white cursor-pointer"
            >
              <span className="hidden md:inline text-xs font-medium text-[#ECECF4]">
                {siteConfig.navigation.drawerTriggerLabel[lang]}
              </span>
              <Menu className="h-4 w-4 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Slide-Over Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            id="integra-side-drawer"
            aria-label={siteConfig.navigation.drawerTitle[lang]}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between border-l border-white/[0.1] bg-[#08080C]/98 p-6 backdrop-blur-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <BrandLogo className="h-6 w-auto" />
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={siteConfig.navigation.closeDrawerAria[lang]}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-white transition-colors hover:border-white/30 hover:bg-white/[0.1] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav
                  aria-label={siteConfig.navigation.drawerTitle[lang]}
                  className="mt-6 space-y-1"
                >
                  {siteConfig.navigation.items.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium text-[#E6E6EC] transition-colors hover:bg-white/[0.05] hover:text-white"
                    >
                      <span>{item.label[lang]}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#D4D4DF]" />
                    </a>
                  ))}
                </nav>

                <div className="mt-8 border-t border-white/[0.08] pt-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#D4D4DF]">
                      <Globe className="h-3.5 w-3.5 text-white" />
                      {siteConfig.navigation.regionSelectorLabel[lang]}
                    </span>
                    <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#E6E6EC]">
                      {activeBadge}
                    </span>
                  </div>

                  <p className="mt-2 text-[13px] leading-relaxed text-[#ECECF4]">
                    {siteConfig.navigation.regionSelectorHint[lang]}
                  </p>

                  <div
                    className="mt-4 space-y-2"
                    role="radiogroup"
                    aria-label={siteConfig.navigation.regionSelectorLabel[lang]}
                  >
                    {siteConfig.localePresets.map((preset) => {
                      const isSelected =
                        locale.region === preset.region && locale.lang === preset.lang;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => {
                            onSelectLocale({ region: preset.region, lang: preset.lang });
                          }}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-left text-sm transition-all cursor-pointer ${
                            isSelected
                              ? 'border-white bg-white text-[#040406] font-semibold'
                              : 'border-white/[0.09] bg-white/[0.025] text-[#E6E6EC] hover:border-white/25 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span>{preset.label}</span>
                          {isSelected ? (
                            <Check className="h-4 w-4 shrink-0 text-[#040406]" />
                          ) : (
                            <span className="font-mono text-xs text-[#D4D4DF]">
                              {preset.currencySymbol}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/[0.08] pt-5 space-y-3">
                <p className="text-[13px] leading-relaxed text-[#ECECF4]">
                  {siteConfig.whatsapp.attendanceWindow[locale.region][lang]}
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#040406] transition-colors hover:bg-[#E6E6EC]"
                >
                  <span>{siteConfig.navigation.headerWhatsappCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
