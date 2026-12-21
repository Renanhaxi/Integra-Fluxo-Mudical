import { useEffect, useState } from 'react';
import { LocaleSelection } from './data/siteConfig';
import {
  detectClientLocaleSync,
  refineLocaleWithGeoIp,
  saveManualLocale,
} from './lib/locale';
import { CircuitBackground } from './components/CircuitBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PillarsSection } from './components/PillarsSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { HowItWorksFaqSection } from './components/HowItWorksFaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { ScrollReveal } from './components/ScrollReveal';

export function App() {
  const [locale, setLocale] = useState<LocaleSelection>(() => detectClientLocaleSync());
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync <html lang="..."> dynamically
  useEffect(() => {
    document.documentElement.lang =
      locale.lang === 'pt'
        ? locale.region === 'EUR'
          ? 'pt-PT'
          : 'pt-BR'
        : 'en';
  }, [locale]);

  // Optional GeoIP refinement (only runs if enabled in siteConfig.geoIp.enabled and no manual override exists)
  useEffect(() => {
    let active = true;
    refineLocaleWithGeoIp().then((refined) => {
      if (active && refined) {
        setLocale(refined);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleManualLocaleChange = (next: LocaleSelection) => {
    saveManualLocale(next);
    setLocale(next);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#040406] text-white">
      {/* Subtle World Map + PCB Circuit Background with LED Pulses */}
      <CircuitBackground />

      {/* Foreground Content Layer */}
      <div className="relative z-10">
        <Header
          locale={locale}
          onSelectLocale={handleManualLocaleChange}
          drawerOpen={drawerOpen}
          setDrawerOpen={setDrawerOpen}
        />

        <main>
          <HeroSection locale={locale} />
          <ScrollReveal>
            <HighlightsSection locale={locale} />
          </ScrollReveal>
          <ScrollReveal>
            <BeforeAfterSection locale={locale} />
          </ScrollReveal>
          <ScrollReveal>
            <PillarsSection locale={locale} />
          </ScrollReveal>
          <ScrollReveal>
            <PortfolioSection locale={locale} />
          </ScrollReveal>
          <ScrollReveal>
            <PricingSection locale={locale} />
          </ScrollReveal>
          <ScrollReveal>
            <HowItWorksFaqSection locale={locale} />
          </ScrollReveal>
        </main>

        <FinalCtaFooter locale={locale} />
      </div>
    </div>
  );
}

export default App;
