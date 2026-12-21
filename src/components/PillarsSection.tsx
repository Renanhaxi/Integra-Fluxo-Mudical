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
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/[0.08] text-amber-300">
                    <IconComponent className="h-5 w-5 stroke-[1.7]" />
                  </div>
                  <span className="font-display text-2xl font-semibold tracking-tight text-amber-300/45">
                    {pillar.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[#ECECF4]">
                    {pillar.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-center gap-2.5 text-center text-sm font-medium text-[#F4F4FA]">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <p>{content.reassuranceBanner[lang]}</p>
        </div>
      </div>
    </section>
  );
};
