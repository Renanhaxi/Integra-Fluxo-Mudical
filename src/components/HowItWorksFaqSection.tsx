import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LocaleSelection, siteConfig } from '../data/siteConfig';

interface HowItWorksFaqSectionProps {
  locale: LocaleSelection;
}

export const HowItWorksFaqSection: React.FC<HowItWorksFaqSectionProps> = ({ locale }) => {
  const { lang } = locale;
  const how = siteConfig.howItWorks;
  const faq = siteConfig.faq;
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="relative">
      {/* 3-Step Timeline */}
      <section className="relative py-22 sm:py-26">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {how.eyebrow[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
              {how.title[lang]}
            </h2>
          </div>

          <div className="mt-12 glass-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
            {how.steps.map((step) => (
              <div
                key={step.number}
                className="p-8 sm:p-10 flex flex-col justify-between gap-7 transition-colors hover:bg-white/[0.03]"
              >
                <span className="font-display text-3xl font-bold tracking-tight text-amber-300">
                  {step.number}
                </span>

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#ECECF4]">
                    {step.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative scroll-mt-24 py-18 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="text-center space-y-3.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              {faq.eyebrow[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-white">
              {faq.title[lang]}
            </h2>
          </div>

          <div className="mt-12 divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 py-6 text-left transition-colors hover:text-white cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-white">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#ECECF4] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-300' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pr-8 text-[15px] leading-[1.75] text-[#ECECF4]">
                          {item.a[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
