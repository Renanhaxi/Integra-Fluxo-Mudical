export type Region = 'BR' | 'EUR' | 'USD';
export type Language = 'pt' | 'en';
export type WhatsAppIntent = 'fechar' | 'agendar' | 'geral' | 'portfolio';

export interface LocaleSelection {
  region: Region;
  lang: Language;
}

export interface LocalePreset {
  id: string;
  label: string;
  shortBadge: string;
  currencySymbol: string;
  region: Region;
  lang: Language;
}

export interface RegionalPlanPrice {
  main: string;
  suffix?: string;
  secondaryLine: string;
  badgeNote?: string;
}

export interface PlanItem {
  id: 'essencial' | 'artista-pronto' | 'presenca-pro';
  featured?: boolean;
  recommendedBadge?: Record<Language, string>;
  name: Record<Language, string>;
  tagline: Record<Language, string>;
  turnaround: Record<Language, string>;
  revisions: Record<Language, string>;
  ctaLabel: Record<Language, string>;
  features: Record<Language, string[]>;
  pricing: Record<Region, Record<Language, RegionalPlanPrice>>;
}

export interface StandaloneServiceItem {
  id: string;
  name: Record<Language, string>;
  detail: Record<Language, string>;
  price: Record<Region, Record<Language, string>>;
}

export interface PortfolioScreen {
  id: string;
  tabLabel: Record<Language, string>;
  caption: Record<Language, string>;
  imageSrc: string;
  aspect: 'desktop' | 'mobile';
  fallbackVariant: 'desktop-hero' | 'player-genres' | 'mobile-view' | 'booking-social';
}

export interface PortfolioCase {
  id: string;
  artistName: string;
  role: Record<Language, string>;
  locationTag: Record<Language, string>;
  liveUrl: string;
  summary: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  customProjectNote: Record<Language, string>;
  screens: PortfolioScreen[];
}

export const WHATSAPP_NUMBER = '55919XXXXXXXX';

export const siteConfig = {
  brand: {
    name: 'INTEGRA',
    logoSrc: '/brand/integra-logo.svg',
    markSrc: '/brand/integra-mark.svg',
    parentDivisionLine: {
      pt: 'Um braço da Integra Fluxo Ai — Posicionamento & Automação',
      en: 'A division of Integra Fluxo Ai — Positioning & Automation',
    },
    copyright: {
      pt: '© 2026 Integra · Brasil · Portugal · Global',
      en: '© 2026 Integra · Brazil · Portugal · Global',
    },
  },

  geoIp: {
    // Desligado por padrão para zero latência e privacidade; ative se desejar refinamento GeoIP client-side
    enabled: false,
    endpoint: 'https://ipapi.co/json/',
    timeoutMs: 2200,
  },

  whatsapp: {
    number: WHATSAPP_NUMBER,
    attendanceWindow: {
      BR: {
        pt: 'Janela de atendimento ao vivo: Seg a Sex · 15h–19h (Horário de Brasília)',
        en: 'Live service window: Mon–Fri · 15:00–19:00 (Brasília Time · BRT)',
      },
      EUR: {
        pt: 'Janela de atendimento ao vivo: Seg a Sex · 18h–22h (Horário de Lisboa)',
        en: 'Live service window: Mon–Fri · 18:00–22:00 (Lisbon / WET) · 19:00–23:00 CET',
      },
      USD: {
        pt: 'Janela de atendimento ao vivo: Seg a Sex · 14h–18h EST (18h–22h UTC)',
        en: 'Live service window: Mon–Fri · 2:00 PM – 6:00 PM EST (18:00–22:00 UTC)',
      },
    },
    messages: {
      pt: {
        geral:
          'Olá! Vim pela página oficial da INTEGRA e quero estruturar meu posicionamento artístico / Press Kit (EPK).',
        portfolio:
          'Olá! Vi o projeto real do case {caseName} na página da INTEGRA e quero um Press Kit nesse nível para o meu projeto artístico.',
        fecharPlan:
          'Olá! Quero fechar o plano *{planName}* na INTEGRA para estruturar meu Press Kit / posicionamento artístico.',
        fechar:
          'Olá! Quero fechar meu Press Kit (EPK) com a INTEGRA. Pode me enviar os próximos passos?',
        agendar:
          'Olá! Gostaria de agendar uma conversa rápida de 15 min no Google Meet para alinhar meu Press Kit com a INTEGRA.',
      },
      en: {
        geral:
          'Hi! I came from the official INTEGRA page and want to upgrade my artist positioning & Press Kit (EPK).',
        portfolio:
          'Hi! I saw the {caseName} showcase on INTEGRA and want a custom Press Kit at that level for my project.',
        fecharPlan:
          'Hi! I would like to get started with the *{planName}* plan at INTEGRA for my artist Press Kit (EPK).',
        fechar:
          'Hi! I am ready to order my custom Press Kit (EPK) with INTEGRA. Could you share the next steps?',
        agendar:
          'Hi! I would like to book a quick 15-min Google Meet call to discuss my artist Press Kit with INTEGRA.',
      },
    },
  },

  socials: {
    soundcloud: 'https://soundcloud.com/',
    instagram: 'https://instagram.com/',
  },

  localePresets: [
    {
      id: 'br-pt',
      label: 'BR · Português (R$)',
      shortBadge: 'BR · R$',
      currencySymbol: 'R$',
      region: 'BR',
      lang: 'pt',
    },
    {
      id: 'eu-pt',
      label: 'PT/EU · Português (€)',
      shortBadge: 'PT/EU · €',
      currencySymbol: '€',
      region: 'EUR',
      lang: 'pt',
    },
    {
      id: 'global-en',
      label: 'Global · English ($)',
      shortBadge: 'EN · $',
      currencySymbol: '$',
      region: 'USD',
      lang: 'en',
    },
  ] as LocalePreset[],

  navigation: {
    items: [
      {
        id: 'antes-depois',
        href: '#antes-depois',
        label: { pt: 'Antes e Depois', en: 'Before & After' },
      },
      {
        id: 'pilares',
        href: '#pilares',
        label: { pt: 'O que Entregamos', en: 'What We Deliver' },
      },
      {
        id: 'portfolio',
        href: '#portfolio',
        label: { pt: 'Portfólio', en: 'Portfolio' },
      },
      {
        id: 'planos',
        href: '#planos',
        label: { pt: 'Planos', en: 'Pricing' },
      },
      {
        id: 'faq',
        href: '#faq',
        label: { pt: 'Dúvidas', en: 'FAQ' },
      },
    ],
    headerWhatsappCta: {
      pt: 'Falar no WhatsApp',
      en: 'Chat on WhatsApp',
    },
    drawerTriggerLabel: {
      pt: 'Região / Menu',
      en: 'Region / Menu',
    },
    drawerTitle: {
      pt: 'Navegação & Região',
      en: 'Navigation & Region',
    },
    regionSelectorLabel: {
      pt: 'Região, Moeda e Idioma',
      en: 'Region, Currency & Language',
    },
    regionSelectorHint: {
      pt: 'Valores, meios de pagamento e atendimento atualizam instantaneamente.',
      en: 'Pricing, payment methods, and support hours update immediately.',
    },
    closeDrawerAria: {
      pt: 'Fechar menu lateral',
      en: 'Close side menu',
    },
  },

  hero: {
    badge: {
      pt: 'Posicionamento artístico & EPK digital',
      en: 'Artist positioning & digital EPK',
    },
    headline: {
      pt: 'Seu som já merece palco grande. Sua apresentação precisa acompanhar.',
      en: 'Your sound belongs on bigger stages. Your presentation needs to match.',
    },
    subtitle: {
      pt: 'Sites oficiais, Press Kits interativos (EPK), fotos editoriais com IA e identidade visual para DJs, beatmakers e produtores musicais. Pagamento único, zero mensalidade — feito para você fechar mais datas.',
      en: 'Official websites, interactive Press Kits (EPK), AI editorial photography, and custom identity for DJs, beatmakers, and producers. One-time investment, zero monthly fees — built to book more shows.',
    },
    primaryCta: {
      pt: 'Ver planos e valores',
      en: 'See plans & pricing',
    },
    secondaryCta: {
      pt: 'Explorar case real',
      en: 'Explore live case',
    },
    showcaseCaption: {
      pt: 'Projeto real entregue · ilker G (Desktop & Mobile em cores reais)',
      en: 'Real delivered showcase · ilker G (Full-color Desktop & Mobile)',
    },
    mockupUrlLabel: {
      pt: 'ilkerg · press kit oficial',
      en: 'ilkerg · official press kit',
    },
  },

  highlights: [
    {
      id: 'delivery',
      icon: 'clock',
      title: {
        pt: 'Entrega em 3–6 dias úteis',
        en: 'Delivery in 3–6 business days',
      },
      description: {
        pt: 'Processo enxuto após envio do briefing para você estrear rápido.',
        en: 'Streamlined production right after briefing so you launch fast.',
      },
    },
    {
      id: 'no-monthly',
      icon: 'shield',
      title: {
        pt: 'Zero mensalidade',
        en: 'Zero monthly fees',
      },
      description: {
        pt: 'Pagamento único com hospedagem gratuita de alta performance inclusa.',
        en: 'One-time investment with fast, reliable free hosting included.',
      },
    },
    {
      id: 'ai-visuals',
      icon: 'sparkles',
      title: {
        pt: 'Fotos com IA & identidade',
        en: 'AI photos & brand identity',
      },
      description: {
        pt: 'Direção estética de estúdio mesmo sem ensaio fotográfico recente.',
        en: 'Editorial-grade artist visuals even without a studio photoshoot.',
      },
    },
    {
      id: 'bookings',
      icon: 'sliders',
      title: {
        pt: 'Pronto para bookings',
        en: 'Built for bookings',
      },
      description: {
        pt: 'Prévias de áudio, bio objetiva, rider técnico e contato direto.',
        en: 'Instant audio previews, sharp bio, tech rider, and direct booking CTA.',
      },
    },
  ],

  beforeAfter: {
    eyebrow: {
      pt: 'O PROBLEMA DOS 5 SEGUNDOS',
      en: 'THE 5-SECOND FILTER',
    },
    title: {
      pt: 'Em 5 segundos, o contratante decide se você vale o cachê que pede.',
      en: 'In 5 seconds, promoters decide whether you are worth your fee.',
    },
    subtitle: {
      pt: 'Curadores, selos e produtores recebem dezenas de propostas por semana. Quando sua apresentação parece improvisada, eles fecham a aba antes mesmo de dar play.',
      en: 'Bookers, labels, and event curators review dozens of pitches weekly. If your presentation looks improvised, they close the tab before ever pressing play.',
    },
    before: {
      tag: { pt: 'ANTES · APRESENTAÇÃO IMPROVISADA', en: 'BEFORE · SCATTERED PRESENCE' },
      title: {
        pt: 'Linktree genérico / links soltos',
        en: 'Generic Linktree & scattered links',
      },
      wireframeItems: {
        pt: [
          'Meu SoundCloud (links misturados)',
          'Fotos Divulgação - Pasta Drive antiga',
          'Chamar no WhatsApp',
        ],
        en: [
          'My SoundCloud (mixed links)',
          'Press Photos - Old Drive Folder',
          'DM for Bookings',
        ],
      },
      points: {
        pt: [
          'Lista fria de botões que obriga o contratante a caçar onde ouvir seu som.',
          'Fotos casuais sem unidade visual ou pastas soltas no Google Drive desatualizadas.',
          'Sem rider técnico claro nem posicionamento de vertente — parece projeto iniciante.',
          'Menor taxa de resposta de bookers e dificuldade real para defender um cachê justo.',
        ],
        en: [
          'Generic button list forcing promoters to hunt down your best tracks.',
          'Inconsistent casual photos or messy, outdated Google Drive folders.',
          'No clear technical rider or sonic positioning — reads like a hobbyist.',
          'Lower response rates from venues and weaker leverage when negotiating fees.',
        ],
      },
    },
    after: {
      tag: { pt: 'DEPOIS · PADRÃO PROFISSIONAL INTEGRA', en: 'AFTER · INTEGRA EPK STANDARD' },
      title: {
        pt: 'Press Kit estruturado da Integra',
        en: 'Structured Integra Press Kit (EPK)',
      },
      wireframeHeader: {
        pt: 'EPK OFICIAL · IDENTIDADE + PLAYER',
        en: 'OFFICIAL EPK · BRAND + AUDIO',
      },
      wireframePills: {
        pt: ['Fotos IA & Logo', 'Sets por Vertente', 'Rider + PDF'],
        en: ['AI Photos & Logo', 'Tracks by Genre', 'Tech Rider + PDF'],
      },
      points: {
        pt: [
          'Impacto visual imediato com foto de presença, identidade limpa e proposta sonora clara.',
          'Player rápido com suas faixas/sets organizados por vertente sem sair da página.',
          'Bio estratégica, rider técnico pronto para palco e PDF oficial em um clique.',
          'Autoridade profissional que facilita respostas de eventos, agências e gravadoras.',
        ],
        en: [
          'Immediate visual authority with editorial imagery, custom logo, and clear sonic identity.',
          'Fast embedded audio previews organized by genre without leaving the page.',
          'Strategic artist bio, stage-ready technical rider, and one-click PDF press kit.',
          'Professional posture that earns faster replies from promoters, clubs, and labels.',
        ],
      },
    },
  },

  pillars: {
    eyebrow: {
      pt: 'O QUE ENTREGAMOS',
      en: 'WHAT WE DELIVER',
    },
    title: {
      pt: 'A estrutura completa para vender seu projeto com autoridade',
      en: 'The complete toolkit to pitch your project with authority',
    },
    subtitle: {
      pt: 'Não entregamos apenas uma página bonita: montamos cada detalhe que faz o contratante levar seu nome a sério.',
      en: 'More than a sleek website — we engineer every detail that makes promoters take your name seriously.',
    },
    items: [
      {
        id: 'epk',
        number: '01',
        icon: 'globe',
        title: {
          pt: 'Site / Press Kit interativo (EPK)',
          en: 'Interactive Website & Digital EPK',
        },
        description: {
          pt: 'Página oficial rápida no celular e no computador, com player de prévias, vertentes musicais, vídeos, agenda/destaques e botão direto para fechar datas.',
          en: 'Fast mobile-first official hub featuring audio previews, genre tabs, live clips, career highlights, and direct booking contact.',
        },
      },
      {
        id: 'ai-photos',
        number: '02',
        icon: 'camera',
        title: {
          pt: 'Direção visual & Fotos com IA',
          en: 'Visual Direction & AI Studio Photos',
        },
        description: {
          pt: 'Tratamento e geração fiel a partir de fotos simples do seu rosto, criando retratos editoriais com iluminação realista de estúdio ou palco — mesmo sem ensaio.',
          en: 'Natural, realistic studio and stage portraits crafted from simple reference photos of you — no expensive photoshoot required.',
        },
      },
      {
        id: 'identity-bio',
        number: '03',
        icon: 'penTool',
        title: {
          pt: 'Logo / Identidade & Bio estratégica',
          en: 'Artist Logo, Identity & Strategic Bio',
        },
        description: {
          pt: 'Criação ou refinamento de marca/monograma, definição de paleta, texto de biografia pensado para contratantes e organização da bio e destaques do Instagram.',
          en: 'Custom artist wordmark or monogram, cohesive color palette, promoter-focused biography, and Instagram profile optimization.',
        },
      },
      {
        id: 'pdf-rider',
        number: '04',
        icon: 'fileCheck',
        title: {
          pt: 'Press Kit em PDF & Rider técnico',
          en: 'Interactive PDF Press Kit & Tech Rider',
        },
        description: {
          pt: 'Documento PDF clicável pronto para enviar em propostas comerciais e seção clara de equipamentos de cabine/palco para produtores de eventos.',
          en: 'Clickable PDF document ready for WhatsApp/email pitches plus a clear booth and stage equipment specification for production teams.',
        },
      },
    ],
    reassuranceBanner: {
      pt: 'Funciona mesmo se você ainda não tem ensaio fotográfico ou músicas lançadas.',
      en: 'Works even if you don’t have a professional photoshoot or officially released tracks yet.',
    },
  },

  portfolioSection: {
    eyebrow: {
      pt: 'PORTFÓLIO · PROJETO REAL',
      en: 'PORTFOLIO · LIVE CASE STUDY',
    },
    title: {
      pt: 'Um projeto real que prova o padrão INTEGRA',
      en: 'A real project proving the INTEGRA standard',
    },
    subtitle: {
      pt: 'Alterne entre as telas abaixo, amplie em tela cheia ou abra o site ao vivo para sentir a experiência real.',
      en: 'Switch between screens below, inspect fullscreen, or open the live site to experience it firsthand.',
    },
    zoomHint: {
      pt: 'Clique para ampliar',
      en: 'Click to expand',
    },
    builtTitle: {
      pt: 'O que foi construído neste projeto',
      en: 'What was engineered in this build',
    },
    liveCta: {
      pt: 'Explorar site ao vivo',
      en: 'Explore live website',
    },
    whatsappCta: {
      pt: 'Quero um projeto nesse nível',
      en: 'I want a project at this level',
    },
    lightboxCloseAria: {
      pt: 'Fechar visualização em tela cheia',
      en: 'Close fullscreen preview',
    },
    lightboxPrevAria: {
      pt: 'Imagem anterior',
      en: 'Previous screen',
    },
    lightboxNextAria: {
      pt: 'Próxima imagem',
      en: 'Next screen',
    },
  },

  cases: [
    {
      id: 'ilkerg',
      artistName: 'ilker G',
      role: {
        pt: 'ilker G — DJ & Produtor Musical',
        en: 'ilker G — DJ & Music Producer',
      },
      locationTag: {
        pt: 'EPK Interativo · Belém, PA · Claro / Escuro',
        en: 'Interactive EPK · Belém, Brazil · Light / Dark',
      },
      liveUrl: 'https://ilkerg.netlify.app',
      summary: {
        pt: 'Press Kit autoral com estética tátil inspirada em hardware de áudio: moeda metálica 3D "IG" giratória, tema claro/escuro instantâneo, abas por vertente que mudam a cor da interface e player próprio estilo SoundCloud para ouvir faixas completas.',
        en: 'Custom EPK featuring tactile audio-hardware aesthetics: spinning 3D metallic "IG" coin, instant light/dark theme toggle, dynamic genre tabs that re-theme accent colors, and a custom SoundCloud-style waveform player for full tracks.',
      },
      deliverables: {
        pt: [
          'Identidade editorial tátil com botões 3D e alternância Claro / Escuro',
          'Moeda metálica 3D "IG" animada no topo ao lado da tipografia condensada',
          'Abas dinâmicas por vertente (Hardcore, Hi-Tech e Deep House) com acento de cor',
          'Player próprio com ondas sonoras (CROJJ · Don’t Lose Your Essence)',
          'Modal direto de proposta ("Reservar Data"), copiar e-mail e tiles 3D sociais',
        ],
        en: [
          'Tactile editorial identity with 3D push-buttons & Light / Dark switcher',
          'Animated 3D metallic "IG" emblem paired with heavy condensed typography',
          'Dynamic genre tabs (Hardcore, Hi-Tech & Deep House) shifting UI accent colors',
          'Custom waveform audio player (CROJJ · Don’t Lose Your Essence)',
          'Built-in booking modal ("Reservar Data"), one-click email copy & 3D social tiles',
        ],
      },
      customProjectNote: {
        pt: 'Cada artista atendido pela INTEGRA recebe estética, cores, estrutura e identidade exclusivas — nunca um template engessado.',
        en: 'Every artist at INTEGRA receives custom visual direction, colors, architecture, and identity tailored to their sound — never a cookie-cutter template.',
      },
      screens: [
        {
          id: 'capa-desktop',
          tabLabel: { pt: 'Capa Desktop', en: 'Desktop Cover' },
          caption: {
            pt: 'Navbar flutuante 3D com alternância Claro/Escuro, moeda metálica "IG" animada, tipografia condensada e retrato editorial em cor real.',
            en: 'Floating 3D navbar with Light/Dark toggle, animated metallic "IG" coin, heavy condensed type, and full-color editorial portrait.',
          },
          imageSrc: '/portfolio/ilkerg-capa-desktop.png',
          aspect: 'desktop',
          fallbackVariant: 'desktop-hero',
        },
        {
          id: 'player-vertentes',
          tabLabel: { pt: 'Player & Vertentes', en: 'Player & Genres' },
          caption: {
            pt: 'Player tátil com waveforms laranjas (CROJJ 4:28 · Don’t Lose Your Essence 5:18) e abas Hardcore (#E61E2E), Hi-Tech (#F2B705) e Deep House (#1D6FEB).',
            en: 'Tactile orange waveform player (CROJJ 4:28 · Don’t Lose Your Essence 5:18) plus Hardcore, Hi-Tech, and Deep House story tabs.',
          },
          imageSrc: '/portfolio/ilkerg-player-vertentes.png',
          aspect: 'desktop',
          fallbackVariant: 'player-genres',
        },
        {
          id: 'mobile',
          tabLabel: { pt: 'Mobile', en: 'Mobile View' },
          caption: {
            pt: 'Experiência vertical pensada para promotores que abrem o link direto pelo Instagram ou WhatsApp no celular.',
            en: 'Thumb-friendly mobile experience designed for promoters opening the link directly from Instagram or WhatsApp.',
          },
          imageSrc: '/portfolio/ilkerg-mobile.png',
          aspect: 'mobile',
          fallbackVariant: 'mobile-view',
        },
        {
          id: 'booking-social',
          tabLabel: { pt: 'Booking & Redes', en: 'Booking & Socials' },
          caption: {
            pt: 'Tiles 3D oficiais (Instagram e SoundCloud), botão "Reservar Data" abrindo modal de proposta e cópia rápida de e-mail com feedback visual.',
            en: '3D official Instagram and SoundCloud tiles, "Reservar Data" booking modal trigger, and one-click email copy with visual confirmation.',
          },
          imageSrc: '/portfolio/ilkerg-booking-redes.png',
          aspect: 'desktop',
          fallbackVariant: 'booking-social',
        },
      ],
    },
  ] as PortfolioCase[],

  pricingSection: {
    eyebrow: {
      pt: 'INVESTIMENTO ÚNICO · SEM MENSALIDADE',
      en: 'ONE-TIME INVESTMENT · ZERO MONTHLY FEES',
    },
    title: {
      pt: 'Investimento único. Presença profissional para a carreira toda.',
      en: 'One-time investment. Professional presence for your entire career.',
    },
    subtitle: {
      pt: 'Mais barato que um único ensaio fotográfico — e pronto para enviar para clubes, festivais e selos em dias.',
      en: 'Costs less than a single photoshoot — and ready to pitch clubs, festivals, and labels in days.',
    },

    anchoring: {
      label: {
        pt: 'Comparativo real de mercado:',
        en: 'Real market comparison:',
      },
      marketSide: {
        BR: {
          pt: 'Contratar separado (site + ensaio/tratamento + logo + PDF): R$ 1.200 a R$ 2.500+',
          en: 'Hiring separately (web + photo retouching + logo + PDF): R$ 1,200 to R$ 2,500+',
        },
        EUR: {
          pt: 'Contratar separado (site + fotos + logo + PDF): €380 a €750+',
          en: 'Hiring separately (web + photo direction + logo + PDF): €380 to €750+',
        },
        USD: {
          pt: 'Contratar separado (site + fotos + logo + PDF): $450 a $900+',
          en: 'Hiring separately (website + AI visuals + logo + PDF): $450 to $900+',
        },
      },
      integraSide: {
        BR: {
          pt: 'Tudo integrado na INTEGRA: a partir de R$ 199,90 (pagamento único)',
          en: 'All-in-one at INTEGRA: starting at R$ 199.90 (one-time payment)',
        },
        EUR: {
          pt: 'Tudo integrado na INTEGRA: a partir de €59 (pagamento único)',
          en: 'All-in-one at INTEGRA: starting at €59 (one-time payment)',
        },
        USD: {
          pt: 'Tudo integrado na INTEGRA: a partir de $89 (pagamento único)',
          en: 'All-in-one at INTEGRA: starting at $89 (one-time payment)',
        },
      },
    },

    plans: [
      {
        id: 'essencial',
        name: { pt: 'Essencial', en: 'Essential' },
        tagline: {
          pt: 'Para quem já tem boas fotos/logo e precisa de um site/EPK oficial rápido.',
          en: 'For artists who already have visuals and need a sharp official EPK fast.',
        },
        turnaround: {
          pt: 'Até 3 dias úteis pós-briefing',
          en: 'Up to 3 business days post-briefing',
        },
        revisions: {
          pt: '1 rodada de ajuste inclusa',
          en: '1 revision round included',
        },
        ctaLabel: {
          pt: 'Escolher Essencial',
          en: 'Choose Essential',
        },
        features: {
          pt: [
            'Site / Press Kit responsivo (até 6 blocos estratégicos)',
            'Player ou embeds de áudio/vídeo e links de plataformas',
            'Botão direto de booking para seu WhatsApp ou e-mail',
            'Hospedagem gratuita de alta velocidade inclusa (sem mensalidade)',
            '1 rodada de ajuste + 30 dias de suporte pós-entrega',
          ],
          en: [
            'Responsive Website / EPK (up to 6 strategic sections)',
            'Audio/video embeds and streaming platform links',
            'Direct booking CTA routed to your WhatsApp or email',
            'Fast free hosting included (zero monthly fees)',
            '1 revision round + 30 days of post-launch support',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 199,90',
              suffix: 'no Pix',
              secondaryLine: '50/50: R$ 99,95 + R$ 99,95 · ou R$ 220,00 no cartão',
            },
            en: {
              main: 'R$ 199.90',
              suffix: 'via Pix',
              secondaryLine: '50/50 split: R$ 99.95 + R$ 99.95 · or R$ 220.00 by card',
            },
          },
          EUR: {
            pt: {
              main: '€59',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Hospedagem gratuita inclusa',
            },
            en: {
              main: '€59',
              suffix: 'one-time payment',
              secondaryLine: 'Zero monthly fees · Free fast hosting included',
            },
          },
          USD: {
            pt: {
              main: '$89',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Hospedagem gratuita inclusa',
            },
            en: {
              main: '$89',
              suffix: 'one-time payment',
              secondaryLine: 'Zero monthly fees · Free fast hosting included',
            },
          },
        },
      },
      {
        id: 'artista-pronto',
        featured: true,
        recommendedBadge: {
          pt: '★ Mais recomendado',
          en: '★ Most recommended',
        },
        name: { pt: 'Kit Artista Pronto', en: 'Ready Artist Kit' },
        tagline: {
          pt: 'O pacote completo de imagem + site para transformar sua percepção profissional.',
          en: 'Complete visual makeover + interactive EPK to elevate your market value.',
        },
        turnaround: {
          pt: 'Até 4 dias úteis pós-briefing',
          en: 'Up to 4 business days post-briefing',
        },
        revisions: {
          pt: '2 rodadas de ajuste inclusas',
          en: '2 revision rounds included',
        },
        ctaLabel: {
          pt: 'Quero o Kit Artista Pronto',
          en: 'Get Ready Artist Kit',
        },
        features: {
          pt: [
            'Site / EPK interativo completo e personalizado',
            'Até 4 fotos artísticas tratadas/geradas com IA em cor real',
            'Logo / monograma artístico + paleta visual básica',
            'Bio estratégica escrita para contratantes + sugestão de destaques IG',
            'Hospedagem gratuita inclusa + 2 rodadas de ajuste',
          ],
          en: [
            'Full custom interactive Website / Digital EPK',
            'Up to 4 natural full-color AI studio/stage artist photos',
            'Custom artist logo / monogram + core color palette',
            'Promoter-ready artist bio + Instagram highlights blueprint',
            'Free hosting included + 2 revision rounds',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 297,00',
              suffix: 'no Pix',
              secondaryLine: '50/50: R$ 148,50 + R$ 148,50 · ou R$ 327,00 no cartão',
            },
            en: {
              main: 'R$ 297.00',
              suffix: 'via Pix',
              secondaryLine: '50/50 split: R$ 148.50 + R$ 148.50 · or R$ 327.00 by card',
            },
          },
          EUR: {
            pt: {
              main: '€99',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Melhor custo-benefício',
            },
            en: {
              main: '€99',
              suffix: 'one-time payment',
              secondaryLine: 'Zero monthly fees · Best overall value',
            },
          },
          USD: {
            pt: {
              main: '$139',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Melhor custo-benefício',
            },
            en: {
              main: '$139',
              suffix: 'one-time payment',
              secondaryLine: 'Zero monthly fees · Best overall value',
            },
          },
        },
      },
      {
        id: 'presenca-pro',
        name: { pt: 'Presença Pro', en: 'Pro Presence' },
        tagline: {
          pt: 'Estrutura máxima com Rider Técnico, PDF interativo, vetores e domínio próprio.',
          en: 'Flagship package with Tech Rider, interactive PDF, vector brand assets & custom domain.',
        },
        turnaround: {
          pt: '5–6 dias úteis pós-briefing',
          en: '5–6 business days post-briefing',
        },
        revisions: {
          pt: '2 rodadas de ajuste inclusas',
          en: '2 revision rounds included',
        },
        ctaLabel: {
          pt: 'Escolher Presença Pro',
          en: 'Choose Pro Presence',
        },
        features: {
          pt: [
            'Site completo + seção/modal dedicado de Rider Técnico e Serviços',
            'Até 8 fotos profissionais com IA + Logo, paleta e tipografia (PNG e vetores)',
            'Press Kit em PDF interativo clicável (3–5 páginas)',
            '2 templates editáveis para redes + bio e capas de destaques IG',
            'Apontamento de domínio próprio incluso + 2 rodadas de ajuste',
          ],
          en: [
            'Full EPK website + dedicated Technical Rider & Services section/modal',
            'Up to 8 AI artist photos + full brand kit (PNG + vector logo, palette, fonts)',
            'Clickable interactive PDF Press Kit (3–5 pages)',
            '2 editable social templates + IG bio & highlight covers',
            'Custom domain DNS setup included + 2 revision rounds',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 447,00',
              suffix: 'no Pix',
              secondaryLine: '50/50: R$ 223,50 + R$ 223,50 · ou R$ 489,00 no cartão',
            },
            en: {
              main: 'R$ 447.00',
              suffix: 'via Pix',
              secondaryLine: '50/50 split: R$ 223.50 + R$ 223.50 · or R$ 489.00 by card',
            },
          },
          EUR: {
            pt: {
              main: '€149',
              suffix: 'pagamento único',
              secondaryLine: 'Entrega completa online + PDF + Rider Técnico',
            },
            en: {
              main: '€149',
              suffix: 'one-time payment',
              secondaryLine: 'Complete web EPK + interactive PDF + Tech Rider',
            },
          },
          USD: {
            pt: {
              main: '$229',
              suffix: 'pagamento único',
              secondaryLine: 'Entrega completa online + PDF + Rider Técnico',
            },
            en: {
              main: '$229',
              suffix: 'one-time payment',
              secondaryLine: 'Complete web EPK + interactive PDF + Tech Rider',
            },
          },
        },
      },
    ] as PlanItem[],

    paymentMethods: {
      label: {
        pt: 'Formas de pagamento aceitas nesta região:',
        en: 'Accepted payment methods for your region:',
      },
      methods: {
        BR: {
          pt: ['Pix à vista', 'Pix 50/50 (50% entrada + 50% na aprovação)', 'Cartão de crédito'],
          en: ['Pix (instant)', '50/50 Split (50% deposit + 50% on approval)', 'Credit Card'],
        },
        EUR: {
          pt: ['Cartão (Débito / Crédito)', 'Apple Pay', 'PayPal'],
          en: ['Card (Debit / Credit)', 'Apple Pay', 'PayPal'],
        },
        USD: {
          pt: ['Card (Crédito / Débito)', 'Apple Pay', 'Google Pay', 'PayPal'],
          en: ['Card', 'Apple Pay', 'Google Pay', 'PayPal'],
        },
      },
    },

    standaloneServices: {
      triggerLabel: {
        pt: 'Ver serviços avulsos',
        en: 'View standalone services',
      },
      subtitle: {
        pt: 'Precisa apenas de um item pontual ou quer complementar seu plano depois? Confira os valores individuais:',
        en: 'Need a single asset or want to expand your kit later? Check standalone rates:',
      },
      ctaLabel: {
        pt: 'Solicitar avulso no WhatsApp',
        en: 'Request standalone item on WhatsApp',
      },
      items: [
        {
          id: 'ai-photos',
          name: { pt: 'Sessão de fotos tratadas com IA', en: 'AI Artist Photo Direction Pack' },
          detail: {
            pt: 'Direção estética realista preservando seus traços reais (4 fotos)',
            en: 'Realistic studio/stage portraits preserving your likeness (4 photos)',
          },
          price: {
            BR: { pt: 'R$ 59,90', en: 'R$ 59.90' },
            EUR: { pt: '€22', en: '€22' },
            USD: { pt: '$29', en: '$29' },
          },
        },
        {
          id: 'logo',
          name: { pt: 'Logo / Monograma artístico', en: 'Artist Logo / Monogram' },
          detail: {
            pt: 'Marca limpa entregue em alta resolução com fundo transparente',
            en: 'High-resolution wordmark/monogram with transparent background',
          },
          price: {
            BR: { pt: 'R$ 79,90', en: 'R$ 79.90' },
            EUR: { pt: '€29', en: '€29' },
            USD: { pt: '$39', en: '$39' },
          },
        },
        {
          id: 'pdf-epk',
          name: { pt: 'Press Kit em PDF interativo', en: 'Interactive PDF Press Kit' },
          detail: {
            pt: 'Documento de 3 a 5 páginas com links clicáveis para envio rápido',
            en: '3–5 page clickable presentation document ready for email/WhatsApp',
          },
          price: {
            BR: { pt: 'R$ 99,90', en: 'R$ 99.90' },
            EUR: { pt: '€35', en: '€35' },
            USD: { pt: '$49', en: '$49' },
          },
        },
        {
          id: 'bio-ig',
          name: { pt: 'Bio estratégica & organização IG', en: 'Strategic Bio & Instagram Setup' },
          detail: {
            pt: 'Texto profissional de perfil + estrutura de destaques para bookings',
            en: 'Booking-focused bio copy + highlights structure for Instagram',
          },
          price: {
            BR: { pt: 'R$ 49,90', en: 'R$ 49.90' },
            EUR: { pt: '€19', en: '€19' },
            USD: { pt: '$25', en: '$25' },
          },
        },
        {
          id: 'domain-setup',
          name: { pt: 'Configuração de domínio próprio', en: 'Custom Domain DNS Configuration' },
          detail: {
            pt: 'Apontamento técnico DNS + certificado SSL (seudj.com / .com.br)',
            en: 'Technical DNS pointing + HTTPS/SSL activation for your domain',
          },
          price: {
            BR: { pt: 'R$ 39,90', en: 'R$ 39.90' },
            EUR: { pt: '€15', en: '€15' },
            USD: { pt: '$19', en: '$19' },
          },
        },
        {
          id: 'single-edit',
          name: { pt: 'Ajuste pontual avulso (pós-suporte)', en: 'Single On-Demand Update' },
          detail: {
            pt: 'Troca de faixas, fotos, agenda ou textos após o período inicial de 30 dias',
            en: 'Updating tracks, photos, tour dates, or copy after the initial 30-day window',
          },
          price: {
            BR: { pt: 'R$ 35–50', en: 'R$ 35–50' },
            EUR: { pt: '€12–18', en: '€12–18' },
            USD: { pt: '$15–25', en: '$15–25' },
          },
        },
        {
          id: 'monthly-care',
          name: { pt: 'Plano opcional de atualização mensal', en: 'Optional Monthly Care Plan' },
          detail: {
            pt: 'Totalmente opcional para artistas que lançam sets/datas toda semana',
            en: '100% optional for active touring artists updating releases & dates weekly',
          },
          price: {
            BR: { pt: 'R$ 39,90/mês', en: 'R$ 39.90/mo' },
            EUR: { pt: '€14/mês', en: '€14/mo' },
            USD: { pt: '$19/mês', en: '$19/mo' },
          },
        },
      ] as StandaloneServiceItem[],
    },

    scopeNotes: {
      title: {
        pt: 'Transparência & regras de escopo:',
        en: 'Transparency & scope terms:',
      },
      items: {
        pt: [
          'O prazo de entrega passa a contar após o preenchimento do briefing e envio dos materiais base.',
          'Cada plano inclui seu limite definido de rodadas de revisão para manter agilidade e preço acessível.',
          'Na modalidade Pix 50/50 (Brasil), você aprova a prévia antes e a liberação final no ar/arquivos ocorre após a 2ª metade.',
          'Caso deseje domínio próprio (.com / .com.br / .pt), a taxa anual de registro é paga à parte diretamente em seu nome; a hospedagem segue gratuita.',
          'Os 30 dias de apoio pós-entrega cobrem estabilidade técnica, funcionamento e ajustes leves de texto ou links.',
        ],
        en: [
          'Turnaround time begins once the onboarding briefing and base materials are received.',
          'Each plan includes a clear number of revision rounds to ensure fast delivery and fair pricing.',
          'For 50/50 split payments (Brazil), final publication and asset release occur upon completion of the second half.',
          'If you want a custom domain (.com / .eu / .pt), annual domain registration is purchased separately in your own name while hosting remains free.',
          'The 30-day post-launch support covers technical stability, uptime, and minor text or link adjustments.',
        ],
      },
    },
  },

  howItWorks: {
    eyebrow: {
      pt: 'COMO FUNCIONA',
      en: 'HOW IT WORKS',
    },
    title: {
      pt: 'Do primeiro contato ao Press Kit no ar em 3 passos',
      en: 'From kickoff to live Press Kit in 3 clear steps',
    },
    steps: [
      {
        number: '01',
        title: {
          pt: '1. Escolha e confirmação',
          en: '1. Plan selection & kickoff',
        },
        description: {
          pt: 'Você escolhe o plano ideal, confirma pelo WhatsApp (ou tira dúvidas em 15 min no Meet) e garante sua vaga na fila de produção.',
          en: 'Pick your plan, confirm via WhatsApp (or book a quick 15-min Meet call), and lock in your production slot.',
        },
      },
      {
        number: '02',
        title: {
          pt: '2. Briefing e produção',
          en: '2. Guided briefing & build',
        },
        description: {
          pt: 'Você responde um briefing rápido pelo celular enviando seus links, referências e fotos simples. Nossa equipe cria design, fotos IA, textos e código.',
          en: 'Complete a simple mobile-friendly briefing with your links and casual reference photos. We craft your visuals, copy, and interactive EPK.',
        },
      },
      {
        number: '03',
        title: {
          pt: '3. Entrega + 30 dias de apoio',
          en: '3. Launch + 30-day support',
        },
        description: {
          pt: 'Apresentamos a prévia, aplicamos os ajustes finos do seu plano, colocamos seu link oficial no ar e acompanhamos você por 30 dias.',
          en: 'Review your preview, apply included refinements, go live on fast free hosting, and enjoy 30 days of dedicated post-launch support.',
        },
      },
    ],
  },

  faq: {
    eyebrow: {
      pt: 'DÚVIDAS FREQUENTES',
      en: 'FREQUENTLY ASKED QUESTIONS',
    },
    title: {
      pt: 'Perguntas comuns antes de começar',
      en: 'Common questions before getting started',
    },
    items: [
      {
        q: {
          pt: 'Preciso pagar alguma mensalidade para manter o site/Press Kit no ar?',
          en: 'Do I have to pay any monthly fee to keep my website/EPK online?',
        },
        a: {
          pt: 'Não. Todos os planos são de pagamento único e já incluem hospedagem gratuita em infraestrutura global rápida com endereço gratuito (ex.: seuprojeto.vercel.app). Você só terá custo anual externo se optar por registrar um domínio próprio (.com ou .com.br), que custa cerca de R$ 40–70/ano direto no seu CPF/nome.',
          en: 'No. Every plan is a one-time payment and includes fast global free hosting under a clean web address. Your only optional recurring cost is if you choose to register a custom domain (.com), which you register directly under your own name for ~$10–14/year.',
        },
      },
      {
        q: {
          pt: 'Ainda não fiz ensaio fotográfico nem lancei músicas oficiais. Consigo fazer?',
          en: 'I don’t have a studio photoshoot or released tracks yet. Can I still do this?',
        },
        a: {
          pt: 'Sim, perfeitamente. Nos planos Kit Artista Pronto e Presença Pro criamos retratos realistas com IA a partir de fotos simples e bem iluminadas do seu rosto no celular. E se você ainda não tem faixas no Spotify, podemos destacar sets gravados, prévias privadas do SoundCloud ou vídeos de performance.',
          en: 'Absolutely. In the Ready Artist Kit and Pro Presence plans, we craft realistic studio/stage portraits using AI from simple well-lit smartphone photos of you. And if you haven’t released on Spotify yet, we showcase your DJ sets, private SoundCloud previews, or live performance clips.',
        },
      },
      {
        q: {
          pt: 'As fotos com IA ficam artificiais ou mudam meu rosto?',
          en: 'Do the AI-treated photos look fake or alter my facial features?',
        },
        a: {
          pt: 'Nosso foco é fidelidade fisionômica e cor real. Trabalhamos iluminação, vestuário sobrio e ambientação de estúdio/cabine preservando seus traços naturais para que promotores reconheçam você pessoalmente no evento.',
          en: 'Our focus is natural likeness and true-to-life color. We refine lighting, styling, and studio/booth atmosphere while keeping your real facial features accurate so promoters recognize you immediately in person.',
        },
      },
      {
        q: {
          pt: 'Como funciona o pagamento no Brasil, em Portugal/Europa e em outros países?',
          en: 'How does payment work in Brazil, Portugal/Europe, and internationally?',
        },
        a: {
          pt: 'No Brasil você pode pagar via Pix à vista, Pix 50/50 (metade para iniciar e metade na aprovação antes da publicação final) ou cartão. Para Portugal, Europa e demais países, trabalhamos com pagamento único seguro via Cartão, Apple Pay, Google Pay ou PayPal na moeda selecionada (EUR ou USD).',
          en: 'In Brazil we accept Pix, 50/50 split Pix, or credit card. For Europe and international clients, we process a secure one-time payment via Card, Apple Pay, Google Pay, or PayPal in EUR or USD.',
        },
      },
      {
        q: {
          pt: 'E se depois eu lançar uma track nova ou quiser trocar links e agenda?',
          en: 'What if I drop a new track later or want to update links and tour dates?',
        },
        a: {
          pt: 'Durante os primeiros 30 dias após a entrega você conta com nosso apoio para ajustes leves de links e textos. Depois disso, seu site continua no ar gratuitamente e, sempre que precisar atualizar faixas ou fotos, pode pedir um ajuste pontual avulso de baixo custo — sem ficar preso a mensalidade.',
          en: 'During your first 30 days post-launch, minor text and link tweaks are covered. After that, your EPK stays online free forever, and whenever you release new music you can request an affordable on-demand update without being locked into a subscription.',
        },
      },
      {
        q: {
          pt: 'Posso conversar rápido antes de decidir qual plano faz mais sentido?',
          en: 'Can we have a quick chat before I decide which plan fits best?',
        },
        a: {
          pt: 'Claro. Você pode chamar diretamente no WhatsApp para tirar dúvidas por mensagem/áudio ou clicar em "Agendar 15 min no Meet" no final da página para alinharmos o melhor caminho para o seu projeto.',
          en: 'Of course. Message us directly on WhatsApp via text/voice note, or click "Book 15 min on Meet" below so we can review your current material and recommend the right plan.',
        },
      },
    ],
  },

  finalCta: {
    eyebrow: {
      pt: 'PRÓXIMO PASSO',
      en: 'NEXT STEP',
    },
    title: {
      pt: 'Pare de perder convites por causa de uma apresentação amadora.',
      en: 'Stop losing bookings to an amateur presentation.',
    },
    subtitle: {
      pt: 'Chame no WhatsApp para iniciar seu Press Kit hoje mesmo ou agende 15 min no Google Meet para alinharmos a melhor opção para o seu momento.',
      en: 'Message us on WhatsApp to launch your Press Kit now or book a quick 15-min Google Meet call to pick the best option for your career.',
    },
    closeButton: {
      pt: 'Quero fechar meu Press Kit',
      en: 'Start my Press Kit now',
    },
    meetButton: {
      pt: 'Agendar 15 min no Meet',
      en: 'Book 15 min on Meet',
    },
  },
} as const;
