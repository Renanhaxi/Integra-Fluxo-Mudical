import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { LocaleSelection, siteConfig } from '../data/siteConfig';
import { PortfolioScreenMedia } from './PortfolioVisualPreview';

interface HeroSectionProps {
  locale: LocaleSelection;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ locale }) => {
  const { lang } = locale;
  const featuredCase = siteConfig.cases[0];
  const desktopScreen = featuredCase.screens[0];
  const mobileScreen = featuredCase.screens[2];

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Clean Editorial Typography & Quiet Breathing Room */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Subtle Status Eyebrow */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/[0.08] px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                {siteConfig.hero.badge[lang]}
              </span>
            </div>

            {/* Refined Agency Headline */}
            <h1 className="font-display text-[2.3rem] sm:text-5xl lg:text-[3.45rem] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              {siteConfig.hero.headline[lang]}
            </h1>

            {/* Crisp Subtitle */}
            <p className="max-w-lg text-base sm:text-[17px] lg:text-[18px] leading-[1.65] text-[#ECECF4]">
              {siteConfig.hero.subtitle[lang]}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-[#09090C] shadow-[0_0_28px_-6px_rgba(251,191,36,0.45)] transition-all hover:bg-amber-300 active:scale-[0.99]"
              >
                <span>{siteConfig.hero.primaryCta[lang]}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-white transition-all hover:border-white/35 hover:bg-white/[0.06]"
              >
                <span>{siteConfig.hero.secondaryCta[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D4D4DF]" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Photorealistic Desktop + Overlapping Mobile Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none pb-10 sm:pb-12">
              {/* Desktop Frame (isolated stacking context so internal text NEVER bleeds over phone) */}
              <div className="relative z-0 isolate overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0B0B0F] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92)] sm:ml-14">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#07070A] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                    <span className="h-2 w-2 rounded-full bg-white/16" />
                  </div>
                  <span className="font-mono text-[11px] font-medium text-[#ECECF4]">
                    {siteConfig.hero.mockupUrlLabel[lang]}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>

                <div className="aspect-[16/10] w-full overflow-hidden bg-[#09080b]">
                  <PortfolioScreenMedia
                    src={desktopScreen.imageSrc}
                    alt={`${featuredCase.artistName} — ${desktopScreen.tabLabel[lang]}`}
                    variant={desktopScreen.fallbackVariant}
                    lang={lang}
                    eager
                  />
                </div>
              </div>

              {/* Cleanly Layered Smartphone Frame (z-20 isolated above desktop frame) */}
              <div className="relative z-20 isolate -mt-16 ml-2 w-[140px] sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:ml-0 sm:w-[158px] overflow-hidden rounded-[22px] border border-white/[0.24] bg-[#08080B] shadow-[0_28px_65px_-8px_rgba(0,0,0,0.98)]">
                <div className="flex justify-center bg-[#060609] py-1">
                  <span className="h-1 w-9 rounded-full bg-white/20" />
                </div>
                <div className="aspect-[9/16] w-full overflow-hidden bg-[#0a090c]">
                  <PortfolioScreenMedia
                    src={mobileScreen.imageSrc}
                    alt={`${featuredCase.artistName} — ${mobileScreen.tabLabel[lang]}`}
                    variant={mobileScreen.fallbackVariant}
                    lang={lang}
                    eager
                  />
                </div>
              </div>

              <p className="mt-3 sm:mt-4 sm:pl-44 text-right font-mono text-xs font-medium text-[#ECECF4]">
                {siteConfig.hero.showcaseCaption[lang]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
