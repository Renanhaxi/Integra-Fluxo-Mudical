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
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4D4DF]">
              {how.eyebrow[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
              {how.title[lang]}
            </h2>
          </div>

          <div className="mt-12 glass-card rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
            {how.steps.map((step) => (
              <div
                key={step.number}
                className="p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors hover:bg-white/[0.02]"
              >
                <span className="font-display text-3xl font-medium tracking-tight text-white/42">
                  {step.number}
                </span>

                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {step.title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#D4D4DF]">
                    {step.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative scroll-mt-24 py-16 sm:py-22">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="text-center space-y-3.5">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4D4DF]">
              {faq.eyebrow[lang]}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
              {faq.title[lang]}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-medium text-white">
                      {item.q[lang]}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#D4D4DF] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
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
                        <div className="pb-5 pr-8 text-sm leading-[1.68] text-[#D4D4DF]">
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
