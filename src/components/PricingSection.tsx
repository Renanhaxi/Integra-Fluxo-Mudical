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
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            {pricing.eyebrow[lang]}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            {pricing.title[lang]}
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#ECECF4]">
            {pricing.subtitle[lang]}
          </p>
        </div>

        {/* Quiet Anchoring Line */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-sm text-[#ECECF4]">
          <span className="line-through decoration-white/45">
            {pricing.anchoring.marketSide[region][lang]}
          </span>
          <span className="hidden sm:inline text-amber-300">→</span>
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
                    <span className="inline-flex items-center rounded-full bg-amber-400 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-[#09090C] shadow-[0_0_20px_-4px_rgba(251,191,36,0.55)]">
                      {plan.recommendedBadge[lang]}
                    </span>
                  </div>
                )}

                <div>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {plan.name[lang]}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#ECECF4]">
                      {plan.tagline[lang]}
                    </p>
                  </div>

                  <div className="mt-6 border-y border-white/[0.1] py-5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-display text-4xl font-bold tracking-tight text-white">
                        {regionalPrice.main}
                      </span>
                      {regionalPrice.suffix && (
                        <span className="text-sm font-medium text-[#F4F4FA]">
                          {regionalPrice.suffix}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-xs font-medium text-[#ECECF4]">
                      {regionalPrice.secondaryLine}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-3.5 text-xs font-mono font-medium text-[#F4F4FA]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-amber-300" />
                      {plan.turnaround[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5 text-amber-300" />
                      {plan.revisions[lang]}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {plan.features[lang].map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[15px] text-white"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.featured ? 'text-amber-300' : 'text-emerald-400'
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
                    className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                      plan.featured
                        ? 'bg-amber-400 text-[#09090C] shadow-[0_0_24px_-6px_rgba(251,191,36,0.45)] hover:bg-amber-300'
                        : 'border border-white/[0.18] bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/[0.1]'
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
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-sm text-[#ECECF4]">
          <span className="inline-flex items-center gap-2 font-medium text-white">
            <CreditCard className="h-4 w-4 text-amber-300" />
            {pricing.paymentMethods.label[lang]}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {pricing.paymentMethods.methods[region][lang].map((method) => (
              <span
                key={method}
                className="rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-1 font-mono text-xs font-medium text-white"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Closed-by-default Standalone Services Accordion */}
        <div className="mt-10 glass-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setStandaloneOpen((prev) => !prev)}
            aria-expanded={standaloneOpen}
            className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.04] cursor-pointer"
          >
            <span className="font-display text-base sm:text-lg font-bold text-white">
              {pricing.standaloneServices.triggerLabel[lang]}
            </span>
            <ChevronDown
              className={`h-5 w-5 text-[#ECECF4] transition-transform duration-200 ${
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
                <div className="border-t border-white/[0.08] px-6 pb-6 pt-5 space-y-4">
                  <p className="text-sm text-[#ECECF4]">
                    {pricing.standaloneServices.subtitle[lang]}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                          className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.1] bg-white/[0.03] p-4 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-display text-[15px] font-bold text-white group-hover:underline">
                              <span>{item.name[lang]}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                            </div>
                            <p className="mt-1 text-[13px] text-[#ECECF4]">
                              {item.detail[lang]}
                            </p>
                          </div>
                          <span className="shrink-0 font-mono text-[13px] font-semibold text-white">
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

        {/* Scope Notes — Spacious & Bright Small Text */}
        <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Info className="h-4 w-4" />
            <span>{pricing.scopeNotes.title[lang]}</span>
          </div>
          <ul className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-[13.5px] leading-relaxed text-[#ECECF4]">
            {pricing.scopeNotes.items[lang].map((note, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
