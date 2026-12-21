import {
  LocaleSelection,
  siteConfig,
  WHATSAPP_NUMBER,
  WhatsAppIntent,
} from '../data/siteConfig';
import { formatLocaleTag } from './locale';

export interface BuildWhatsAppOptions {
  locale: LocaleSelection;
  intent: WhatsAppIntent;
  planName?: string;
  caseName?: string;
  customItemName?: string;
}

export function buildWhatsAppUrl({
  locale,
  intent,
  planName,
  caseName,
  customItemName,
}: BuildWhatsAppOptions): string {
  const tag = formatLocaleTag(locale);
  const templates = siteConfig.whatsapp.messages[locale.lang];

  let body: string;

  if (intent === 'portfolio' && caseName) {
    body = templates.portfolio.replace('{caseName}', caseName);
  } else if (intent === 'fechar' && planName) {
    body = templates.fecharPlan.replace('{planName}', planName);
  } else if (intent === 'fechar' && customItemName) {
    body = templates.fecharPlan.replace('{planName}', customItemName);
  } else if (intent === 'fechar') {
    body = templates.fechar;
  } else if (intent === 'agendar') {
    body = templates.agendar;
  } else {
    body = templates.geral;
  }

  const intentLabel =
    intent === 'agendar'
      ? locale.lang === 'pt'
        ? 'Intenção: agendar (15 min Meet)'
        : 'Intent: agendar (15-min Meet)'
      : intent === 'fechar'
      ? locale.lang === 'pt'
        ? `Intenção: fechar${planName ? ` · Plano: ${planName}` : customItemName ? ` · Item: ${customItemName}` : ''}`
        : `Intent: fechar${planName ? ` · Plan: ${planName}` : customItemName ? ` · Item: ${customItemName}` : ''}`
      : intent === 'portfolio'
      ? locale.lang === 'pt'
        ? `Intenção: fechar · Ref: ${caseName || 'Portfólio'}`
        : `Intent: fechar · Ref: ${caseName || 'Portfolio'}`
      : locale.lang === 'pt'
      ? 'Intenção: atendimento'
      : 'Intent: inquiry';

  const fullMessage = `${tag} (${intentLabel})\n${body}`;
  const cleanPhone = (siteConfig.whatsapp.number || WHATSAPP_NUMBER).replace(/[^0-9A-Za-z]/g, '');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(fullMessage)}`;
}
