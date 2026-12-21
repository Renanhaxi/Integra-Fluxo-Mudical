import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Info,
  RefreshCw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LocaleSelection, siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../lib/whatsapp';

interface PricingSectionProps {
  locale: LocaleSelection;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ locale }) => {
  const { region, lang } = locale;
  const pricing = siteConfig.pricingSection;
  const [standaloneOpen, setStandaloneOpen] = useState(false);

  return (
    <section id="planos" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center space-y-3.5">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4D4DF]">
            {pricing.eyebrow[lang]}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
            {pricing.title[lang]}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#D4D4DF]">
            {pricing.subtitle[lang]}
          </p>
        </div>

        {/* Quiet Anchoring Line */}
        <div className="mt-10 flex flex-col lg:flex-row items-center justify-center gap-2 lg:gap-4 text-center text-xs sm:text-sm text-[#D4D4DF]">
          <span className="line-through decoration-white/30">
            {pricing.anchoring.marketSide[region][lang]}
          </span>
          <span className="hidden lg:inline text-white/25">→</span>
          <span className="font-semibold text-white">
            {pricing.anchoring.integraSide[region][lang]}
          </span>
        </div>

        {/* 3 Plan Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricing.plans.map((plan) => {
            const regionalPrice = plan.pricing[region][lang];
            const whatsappPlanHref = buildWhatsAppUrl({
              locale,
              intent: 'fechar',
              planName: plan.name[lang],
            });

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 ${
                  plan.featured
                    ? 'glass-card-featured lg:-my-2 lg:py-10'
                    : 'glass-card glass-card-hover'
                }`}
              >
                {plan.featured && plan.recommendedBadge && (
                  <div className="-mt-11 sm:-mt-13 mb-4 flex justify-center">
                    <span className="inline-flex items-center rounded-full bg-white px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-[#040406] shadow">
                      {plan.recommendedBadge[lang]}
                    </span>
                  </div>
                )}

                <div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                      {plan.name[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#D4D4DF]">
                      {plan.tagline[lang]}
                    </p>
                  </div>

                  <div className="mt-6 border-y border-white/[0.08] py-5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-display text-4xl font-semibold tracking-tight text-white">
                        {regionalPrice.main}
                      </span>
                      {regionalPrice.suffix && (
                        <span className="text-xs font-medium text-[#E6E6EC]/85">
                          {regionalPrice.suffix}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 font-mono text-[11.5px] text-[#D4D4DF]">
                      {regionalPrice.secondaryLine}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3 text-[11px] font-mono text-[#D4D4DF]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-white/92" />
                      {plan.turnaround[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5 text-white/92" />
                      {plan.revisions[lang]}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features[lang].map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#E6E6EC]"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.featured ? 'text-white' : 'text-white/90'
                          }`}
                        />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={whatsappPlanHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all ${
                      plan.featured
                        ? 'bg-white text-[#040406] hover:bg-[#E6E6EC]'
                        : 'border border-white/[0.18] bg-white/[0.03] text-white hover:border-white/40 hover:bg-white/[0.09]'
                    }`}
                  >
                    <span>{plan.ctaLabel[lang]}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Methods */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-center text-xs text-[#D4D4DF]">
          <span className="inline-flex items-center gap-1.5 text-[#E6E6EC]">
            <CreditCard className="h-4 w-4 text-white/80" />
            {pricing.paymentMethods.label[lang]}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {pricing.paymentMethods.methods[region][lang].map((method) => (
              <span
                key={method}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#E6E6EC]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Closed-by-default Standalone Services Accordion */}
        <div className="mt-8 glass-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setStandaloneOpen((prev) => !prev)}
            aria-expanded={standaloneOpen}
            className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-white/[0.03] cursor-pointer"
          >
            <span className="font-display text-base font-semibold text-white">
              {pricing.standaloneServices.triggerLabel[lang]}
            </span>
            <ChevronDown
              className={`h-4.5 w-4.5 text-[#D4D4DF] transition-transform duration-200 ${
                standaloneOpen ? 'rotate-180 text-white' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {standaloneOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.24, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="border-t border-white/[0.07] px-6 pb-6 pt-4 space-y-4">
                  <p className="text-xs sm:text-sm text-[#D4D4DF]">
                    {pricing.standaloneServices.subtitle[lang]}
                  </p>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {pricing.standaloneServices.items.map((item) => {
                      const itemUrl = buildWhatsAppUrl({
                        locale,
                        intent: 'fechar',
                        customItemName: item.name[lang],
                      });
                      return (
                        <a
                          key={item.id}
                          href={itemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.05]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-display text-sm font-semibold text-white group-hover:underline">
                              <span>{item.name[lang]}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                            </div>
                            <p className="mt-0.5 text-xs text-[#D4D4DF]">
                              {item.detail[lang]}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-xs font-semibold text-white">
                            {item.price[region][lang]}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scope Notes */}
        <div className="mt-6 px-2">
          <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-wider text-[#D4D4DF]">
            <Info className="h-3.5 w-3.5" />
            <span>{pricing.scopeNotes.title[lang]}</span>
          </div>
          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs leading-relaxed text-[#D4D4DF]/85">
            {pricing.scopeNotes.items[lang].map((note, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
