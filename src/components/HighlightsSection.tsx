import React from 'react';
import { Clock, ShieldCheck, Sliders, Sparkles } from 'lucide-react';
import { LocaleSelection, siteConfig } from '../data/siteConfig';

interface HighlightsSectionProps {
  locale: LocaleSelection;
}

const iconMap = {
  clock: Clock,
  shield: ShieldCheck,
  sparkles: Sparkles,
  sliders: Sliders,
} as const;

export const HighlightsSection: React.FC<HighlightsSectionProps> = ({ locale }) => {
  const { lang } = locale;

  return (
    <section aria-label={lang === 'pt' ? 'Diferenciais' : 'Key advantages'} className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
          {siteConfig.highlights.map((item) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Sparkles;
            return (
              <div
                key={item.id}
                className="p-6 flex flex-col justify-between gap-4 transition-colors hover:bg-white/[0.02]"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/[0.08] text-amber-300">
                  <IconComponent className="h-4.5 w-4.5 stroke-[1.8]" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold tracking-tight text-white">
                    {item.title[lang]}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#ECECF4]">
                    {item.description[lang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
