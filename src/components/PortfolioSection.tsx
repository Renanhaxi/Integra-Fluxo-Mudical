import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LocaleSelection, siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { PortfolioScreenMedia } from './PortfolioVisualPreview';

interface PortfolioSectionProps {
  locale: LocaleSelection;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ locale }) => {
  const { lang } = locale;
  const copy = siteConfig.portfolioSection;

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeCase = siteConfig.cases[activeCaseIdx] || siteConfig.cases[0];
  const screens = activeCase.screens;
  const currentScreen = screens[activeScreenIdx] || screens[0];

  const handlePrevScreen = useCallback(() => {
    setActiveScreenIdx((prev) => (prev - 1 + screens.length) % screens.length);
  }, [screens.length]);

  const handleNextScreen = useCallback(() => {
    setActiveScreenIdx((prev) => (prev + 1) % screens.length);
  }, [screens.length]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') handlePrevScreen();
      if (e.key === 'ArrowRight') handleNextScreen();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, handlePrevScreen, handleNextScreen]);

  const whatsappPortfolioUrl = buildWhatsAppUrl({
    locale,
    intent: 'portfolio',
    caseName: activeCase.artistName,
  });

  return (
    <section id="portfolio" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {copy.eyebrow[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              {copy.title[lang]}
            </h2>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#ECECF4]">
              {copy.subtitle[lang]}
            </p>
          </div>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label={`${activeCase.artistName} screens`}
            className="inline-flex flex-wrap gap-1 rounded-full border border-white/[0.1] bg-white/[0.03] p-1 self-start md:self-auto"
          >
            {screens.map((screen, idx) => {
              const isActive = idx === activeScreenIdx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveScreenIdx(idx)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#040406] font-bold'
                      : 'text-[#ECECF4] hover:text-white'
                  }`}
                >
                  {screen.tabLabel[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multi-Case Switcher (automatically activates when more cases are added to siteConfig.cases) */}
        {siteConfig.cases.length > 1 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {siteConfig.cases.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setActiveScreenIdx(0);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  idx === activeCaseIdx
                    ? 'bg-white text-[#040406]'
                    : 'border border-white/[0.12] bg-white/[0.03] text-[#E6E6EC] hover:border-white/30'
                }`}
              >
                {c.artistName}
              </button>
            ))}
          </div>
        )}

        {/* Flagship Case Showcase Surface */}
        <div className="mt-10 glass-card rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Left (7 cols): Full-Color Interactive Viewport */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`${copy.zoomHint[lang]} — ${currentScreen.tabLabel[lang]}`}
                  className="block w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-[#08080B] text-left shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] transition-all hover:border-white/30 cursor-zoom-in"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#060609] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-white/18" />
                      <span className="h-2 w-2 rounded-full bg-white/18" />
                      <span className="h-2 w-2 rounded-full bg-white/18" />
                    </div>
                    <span className="font-mono text-[11.5px] font-medium text-[#ECECF4]">
                      {activeCase.artistName} · {currentScreen.tabLabel[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#ECECF4] group-hover:text-white">
                      <Maximize2 className="h-3 w-3" />
                      <span className="hidden sm:inline">{copy.zoomHint[lang]}</span>
                    </span>
                  </div>

                  {currentScreen.aspect === 'mobile' ? (
                    <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#060609] p-4 sm:p-6">
                      <div className="h-full aspect-[9/16] max-w-[230px] overflow-hidden rounded-[22px] border border-white/20 shadow-2xl">
                        <PortfolioScreenMedia
                          src={currentScreen.imageSrc}
                          alt={`${activeCase.artistName} — ${currentScreen.tabLabel[lang]}`}
                          variant={currentScreen.fallbackVariant}
                          lang={lang}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#09080b]">
                      <PortfolioScreenMedia
                        src={currentScreen.imageSrc}
                        alt={`${activeCase.artistName} — ${currentScreen.tabLabel[lang]}`}
                        variant={currentScreen.fallbackVariant}
                        lang={lang}
                      />
                    </div>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <p className="text-[13.5px] sm:text-sm leading-relaxed text-[#ECECF4]">
                  {currentScreen.caption[lang]}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevScreen}
                    aria-label={copy.lightboxPrevAria[lang]}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextScreen}
                    aria-label={copy.lightboxNextAria[lang]}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-white transition-colors hover:border-white/30 hover:bg-white/[0.08] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right (5 cols): Editorial Case Spec Column with Hairline Dividers */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {activeCase.locationTag[lang]}
                </div>

                <h3 className="mt-3.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  {activeCase.role[lang]}
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.7] text-[#ECECF4]">
                  {activeCase.summary[lang]}
                </p>

                <div className="mt-7 border-t border-white/[0.1] pt-6">
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                    {copy.builtTitle[lang]}
                  </div>
                  <ul className="mt-3.5 divide-y divide-white/[0.08]">
                    {activeCase.deliverables[lang].map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 py-3 text-[15px] text-white"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 text-[13.5px] leading-relaxed text-[#E4E4EE]">
                  {activeCase.customProjectNote[lang]}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={whatsappPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#040406] transition-all hover:bg-[#E6E6EC]"
                >
                  <span>{copy.whatsappCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={activeCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-white transition-all hover:border-white/35 hover:bg-white/[0.07]"
                >
                  <span>{copy.liveCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4D4DF]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCase.artistName} — ${currentScreen.tabLabel[lang]}`}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-black/94 p-4 sm:p-6 backdrop-blur-2xl"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 font-mono text-xs text-white">
                  {activeScreenIdx + 1} / {screens.length}
                </span>
                <span className="font-display text-sm sm:text-base font-semibold text-white">
                  {activeCase.artistName} · {currentScreen.tabLabel[lang]}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label={copy.lightboxCloseAria[lang]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-black cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative mx-auto my-4 flex w-full max-w-5xl flex-1 items-center justify-center min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handlePrevScreen}
                aria-label={copy.lightboxPrevAria[lang]}
                className="absolute left-1 sm:-left-4 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {currentScreen.aspect === 'mobile' ? (
                <div className="h-full max-h-[74vh] aspect-[9/16] overflow-hidden rounded-[26px] border border-white/25 bg-[#0a090c] shadow-2xl">
                  <PortfolioScreenMedia
                    src={currentScreen.imageSrc}
                    alt={`${activeCase.artistName} — ${currentScreen.tabLabel[lang]}`}
                    variant={currentScreen.fallbackVariant}
                    lang={lang}
                    eager
                  />
                </div>
              ) : (
                <div className="w-full max-h-[76vh] aspect-[16/10] overflow-hidden rounded-2xl border border-white/20 bg-[#09080b] shadow-2xl">
                  <PortfolioScreenMedia
                    src={currentScreen.imageSrc}
                    alt={`${activeCase.artistName} — ${currentScreen.tabLabel[lang]}`}
                    variant={currentScreen.fallbackVariant}
                    lang={lang}
                    eager
                  />
                </div>
              )}

              <button
                type="button"
                onClick={handleNextScreen}
                aria-label={copy.lightboxNextAria[lang]}
                className="absolute right-1 sm:-right-4 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              className="mx-auto flex w-full max-w-4xl flex-col items-center gap-3 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs sm:text-sm text-[#E6E6EC]">
                {currentScreen.caption[lang]}
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {screens.map((sc, idx) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScreenIdx(idx)}
                    className={`rounded-full px-3 py-1 text-xs transition-colors cursor-pointer ${
                      idx === activeScreenIdx
                        ? 'bg-white text-black font-semibold'
                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {sc.tabLabel[lang]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
