import { Language, LocaleSelection, Region, siteConfig } from '../data/siteConfig';

const STORAGE_KEY = 'integra_locale_override_v1';

const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo',
  'America/Belem',
  'America/Fortaleza',
  'America/Recife',
  'America/Araguaina',
  'America/Maceio',
  'America/Bahia',
  'America/Manaus',
  'America/Campo_Grande',
  'America/Cuiaba',
  'America/Porto_Velho',
  'America/Boa_Vista',
  'America/Rio_Branco',
  'America/Eirunepe',
  'America/Noronha',
  'America/Santarem',
]);

const PORTUGAL_TIMEZONES = new Set([
  'Europe/Lisbon',
  'Atlantic/Lisbon',
  'Atlantic/Madeira',
  'Atlantic/Azores',
]);

const EU_COUNTRY_CODES = new Set([
  'PT', 'ES', 'FR', 'DE', 'IT', 'NL', 'BE', 'LU', 'IE', 'AT',
  'FI', 'GR', 'EE', 'LV', 'LT', 'SK', 'SI', 'MT', 'CY', 'HR',
]);

function isPortugueseBrowser(): boolean {
  if (typeof navigator === 'undefined') return true;
  const candidates = [
    ...(navigator.languages || []),
    navigator.language || '',
  ];
  return candidates.some((code) => code.toLowerCase().startsWith('pt'));
}

function getBrowserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

export function readStoredLocale(): LocaleSelection | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LocaleSelection>;
    const validRegion =
      parsed.region === 'BR' || parsed.region === 'EUR' || parsed.region === 'USD';
    const validLang = parsed.lang === 'pt' || parsed.lang === 'en';
    if (validRegion && validLang) {
      return { region: parsed.region!, lang: parsed.lang! };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveManualLocale(selection: LocaleSelection): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function detectClientLocaleSync(): LocaleSelection {
  const stored = readStoredLocale();
  if (stored) return stored;

  const tz = getBrowserTimezone();
  const ptBrowser = isPortugueseBrowser();

  // 1. Timezones do Brasil -> { region: 'BR', lang: 'pt' }
  if (BRAZIL_TIMEZONES.has(tz)) {
    return { region: 'BR', lang: 'pt' };
  }

  // 2. Europe/*, Atlantic/Lisbon, Atlantic/Madeira, Atlantic/Azores
  if (PORTUGAL_TIMEZONES.has(tz) || tz.startsWith('Europe/')) {
    const isPtTz = PORTUGAL_TIMEZONES.has(tz);
    const lang: Language = ptBrowser || isPtTz ? 'pt' : 'en';
    return { region: 'EUR', lang };
  }

  // 3. Demais países -> { region: 'USD', lang: pt se navegador for pt*; caso contrário en }
  return {
    region: 'USD',
    lang: ptBrowser ? 'pt' : 'en',
  };
}

/**
 * Refinamento opcional via GeoIP client-side (desativado por padrão em siteConfig.geoIp.enabled).
 * Nunca sobrescreve escolha manual salva no localStorage e falha silenciosamente em adblockers.
 */
export async function refineLocaleWithGeoIp(): Promise<LocaleSelection | null> {
  if (!siteConfig.geoIp.enabled || typeof window === 'undefined') {
    return null;
  }

  if (readStoredLocale()) {
    return null;
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), siteConfig.geoIp.timeoutMs);

  try {
    const res = await fetch(siteConfig.geoIp.endpoint, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { country_code?: string; currency?: string };
    const country = (data.country_code || '').toUpperCase();
    const ptBrowser = isPortugueseBrowser();

    if (country === 'BR') {
      return { region: 'BR', lang: 'pt' };
    }
    if (country === 'PT') {
      return { region: 'EUR', lang: 'pt' };
    }
    if (EU_COUNTRY_CODES.has(country) || data.currency === 'EUR') {
      return { region: 'EUR', lang: ptBrowser ? 'pt' : 'en' };
    }
    if (country) {
      return { region: 'USD', lang: ptBrowser ? 'pt' : 'en' };
    }
    return null;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export function formatLocaleTag(selection: LocaleSelection): string {
  return `[${selection.region} | ${selection.lang.toUpperCase()}]`;
}

export function getActiveShortBadge(selection: LocaleSelection): string {
  const currencyMap: Record<Region, string> = {
    BR: 'R$',
    EUR: '€',
    USD: '$',
  };
  const regionLabel = selection.region === 'EUR' ? 'PT/EU' : selection.region === 'USD' ? 'Global' : 'BR';
  return `${regionLabel} · ${selection.lang.toUpperCase()} (${currencyMap[selection.region]})`;
}
