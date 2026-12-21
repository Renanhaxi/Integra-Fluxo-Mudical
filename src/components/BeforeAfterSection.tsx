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
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            {content.eyebrow[lang]}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            {content.title[lang]}
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#ECECF4]">
            {content.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {/* BEFORE */}
          <div className="glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-rose-300">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                {content.before.tag[lang]}
              </div>

              <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-bold text-white">
                {content.before.title[lang]}
              </h3>

              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-black/45 p-4 space-y-2.5">
                {content.before.wireframeItems[lang].map((mockLabel) => (
                  <div
                    key={mockLabel}
                    className="rounded-lg border border-white/[0.09] bg-white/[0.03] py-2 px-3 text-center text-[13px] font-medium text-[#E4E4EE]"
                  >
                    {mockLabel}
                  </div>
                ))}
              </div>

              <ul className="mt-7 space-y-4">
                {content.before.points[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] text-[#ECECF4]">
                    <Minus className="mt-1 h-4 w-4 shrink-0 text-rose-400" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* AFTER */}
          <div className="rounded-3xl border border-emerald-400/30 bg-gradient-to-b from-emerald-950/30 via-[#0E1114]/92 to-[#0A0B0F]/95 p-7 sm:p-9 shadow-[0_24px_60px_-24px_rgba(16,185,129,0.22)] backdrop-blur-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                {content.after.tag[lang]}
              </div>

              <h3 className="mt-3.5 font-display text-xl sm:text-2xl font-bold text-white">
                {content.after.title[lang]}
              </h3>

              <div className="mt-6 rounded-2xl border border-white/[0.14] bg-black/55 p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.1] pb-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11.5px] font-semibold text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {content.after.wireframeHeader[lang]}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-black">
                    BOOKING ↗
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px] font-medium text-white">
                  {content.after.wireframePills[lang].map((pill) => (
                    <div
                      key={pill}
                      className="rounded-lg border border-white/[0.12] bg-white/[0.05] py-2 px-1.5"
                    >
                      {pill}
                    </div>
                  ))}
                </div>
              </div>

              <ul className="mt-7 space-y-4">
                {content.after.points[lang].map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] text-white">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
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
