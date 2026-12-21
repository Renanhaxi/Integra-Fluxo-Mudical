import React from 'react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { LocaleSelection, siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../lib/whatsapp';
import { BrandLogo } from './BrandLogo';

interface FinalCtaFooterProps {
  locale: LocaleSelection;
}

export const FinalCtaFooter: React.FC<FinalCtaFooterProps> = ({ locale }) => {
  const { region, lang } = locale;
  const cta = siteConfig.finalCta;

  const closeHref = buildWhatsAppUrl({
    locale,
    intent: 'fechar',
  });

  const scheduleHref = buildWhatsAppUrl({
    locale,
    intent: 'agendar',
  });

  const generalWhatsappHref = buildWhatsAppUrl({
    locale,
    intent: 'geral',
  });

  return (
    <>
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.16] bg-gradient-to-b from-[#111118]/92 to-[#09090D]/95 p-8 sm:p-14 text-center shadow-[0_32px_90px_-30px_rgba(255,255,255,0.08)] backdrop-blur-xl">
            <div className="relative z-10 mx-auto max-w-2xl space-y-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                {cta.eyebrow[lang]}
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
                {cta.title[lang]}
              </h2>

              <p className="text-[15px] sm:text-base leading-relaxed text-[#ECECF4]">
                {cta.subtitle[lang]}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-3">
                <a
                  href={closeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-bold text-[#09090C] shadow-[0_0_28px_-6px_rgba(251,191,36,0.45)] transition-all hover:bg-amber-300"
                >
                  <span>{cta.closeButton[lang]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={scheduleHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.18] bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-white transition-all hover:border-white/40 hover:bg-white/[0.08]"
                >
                  <Calendar className="h-4 w-4 text-[#D4D4DF]" />
                  <span>{cta.meetButton[lang]}</span>
                </a>
              </div>

              <div className="pt-2 flex items-center justify-center gap-2 text-[13px] font-medium text-[#ECECF4]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <Clock className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>{siteConfig.whatsapp.attendanceWindow[region][lang]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.06] bg-[#040406]/95 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <a href="#" aria-label="INTEGRA" className="shrink-0">
              <BrandLogo className="h-6 w-auto" />
            </a>

            <nav
              aria-label={lang === 'pt' ? 'Links do rodapé' : 'Footer navigation'}
              className="flex flex-wrap items-center justify-center gap-6 text-[13.5px] font-medium text-[#ECECF4]"
            >
              {siteConfig.navigation.items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label[lang]}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={siteConfig.socials.soundcloud}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SoundCloud"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[#FF5500]/25 bg-[#FF5500]/10 text-[#FF6A22] transition-all hover:border-[#FF5500]/55 hover:bg-[#FF5500]/18"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M11.56 8.87V17h8.76c1.48 0 2.68-1.2 2.68-2.68 0-1.36-1.02-2.49-2.34-2.65a4.32 4.32 0 0 0-4.27-3.73c-1.97 0-3.64 1.32-4.16 3.13-.22-.13-.44-.2-.67-.2Zm-2.16.95V17h1.2V9.82h-1.2Zm-2.1 1.48V17h1.2v-5.7H7.3Zm-2.1 1.35V17h1.2v-4.35H5.2Zm-2.1 1.15V17h1.2v-3.2H3.1ZM1 14.85V17h1.2v-2.15H1Z" />
                </svg>
              </a>

              <a
                href={generalWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[#25D366]/25 bg-[#25D366]/10 text-[#25D366] transition-all hover:border-[#25D366]/55 hover:bg-[#25D366]/18"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.77 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.49.22.57.34.07.12.07.72-.17 1.4Z" />
                </svg>
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[#E1306C]/25 bg-[#E1306C]/10 text-[#F472B6] transition-all hover:border-[#E1306C]/55 hover:bg-[#E1306C]/18"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-white/[0.08] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[13px] text-[#E4E4EE]">
            <p>{siteConfig.brand.copyright[lang]}</p>
            <p className="text-[#DCDCE8]">
              {siteConfig.brand.parentDivisionLine[lang]}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
