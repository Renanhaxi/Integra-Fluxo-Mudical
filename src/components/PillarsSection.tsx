import React from 'react';
import { Camera, CheckCircle2, FileCheck2, Globe, PenTool } from 'lucide-react';
import { LocaleSelection, siteConfig } from '../data/siteConfig';

interface PillarsSectionProps {
  locale: LocaleSelection;
}

const pillarIcons = {
  globe: Globe,
  camera: Camera,
  penTool: PenTool,
  fileCheck: FileCheck2,
} as const;

export const PillarsSection: React.FC<PillarsSectionProps> = ({ locale }) => {
  const { lang } = locale;
  const content = siteConfig.pillars;

  return (
    <section id="pilares" className="relative scroll-mt-24 py-20 sm:py-24">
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

        {/* Clean Architectural 2x2 Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {content.items.map((pillar) => {
            const IconComponent =
              pillarIcons[pillar.icon as keyof typeof pillarIcons] || Globe;
            return (
              <div
                key={pillar.id}
                className="glass-card glass-card-hover rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-7"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-white">
                    <IconComponent className="h-5 w-5 stroke-[1.6]" />
                  </div>
                  <span className="font-display text-2xl font-medium tracking-tight text-white/42">
                    {pillar.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#D4D4DF]">
                    {pillar.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5 text-center text-xs sm:text-sm text-[#E6E6EC]/90">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <p>{content.reassuranceBanner[lang]}</p>
        </div>
      </div>
    </section>
  );
};
