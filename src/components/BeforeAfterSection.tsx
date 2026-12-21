import React from 'react';
import { Check, Minus } from 'lucide-react';
import { LocaleSelection, siteConfig } from '../data/siteConfig';

interface BeforeAfterSectionProps {
  locale: LocaleSelection;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ locale }) => {
  const { lang } = locale;
  const content = siteConfig.beforeAfter;

  return (
    <section id="antes-depois" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3.5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4D4DF]">
            {content.eyebrow[lang]}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
            {content.title[lang]}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#D4D4DF]">
            {content.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {/* BEFORE */}
          <div className="glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#D4D4DF]">
                <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                {content.before.tag[lang]}
              </div>

              <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-semibold text-[#E6E6EC]">
                {content.before.title[lang]}
              </h3>

              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-black/40 p-4 space-y-2">
                {content.before.wireframeItems[lang].map((mockLabel) => (
                  <div
                    key={mockLabel}
                    className="rounded-lg border border-white/[0.06] bg-white/[0.02] py-2 px-3 text-center text-xs text-[#D4D4DF]/70"
                  >
                    {mockLabel}
                  </div>
                ))}
              </div>

              <ul className="mt-7 space-y-3.5">
                {content.before.points[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#D4D4DF]">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-white/35" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AFTER */}
          <div className="rounded-3xl border border-white/[0.22] bg-gradient-to-b from-[#13131A]/90 to-[#0B0B0F]/92 p-7 sm:p-9 shadow-[0_24px_60px_-24px_rgba(255,255,255,0.08)] backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {content.after.tag[lang]}
              </div>

              <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-semibold text-white">
                {content.after.title[lang]}
              </h3>

              <div className="mt-6 rounded-2xl border border-white/[0.12] bg-black/55 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {content.after.wireframeHeader[lang]}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-black">
                    BOOKING ↗
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px] text-[#E6E6EC]">
                  {content.after.wireframePills[lang].map((pill) => (
                    <div
                      key={pill}
                      className="rounded-lg border border-white/[0.09] bg-white/[0.04] py-2 px-1.5"
                    >
                      {pill}
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-7 space-y-3.5">
                {content.after.points[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#E6E6EC]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
