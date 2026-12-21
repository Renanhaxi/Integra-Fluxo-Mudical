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
        pt: 'Atendimento ao vivo: Seg a Sex · 15h–19h (Brasília)',
        en: 'Live hours: Mon–Fri · 15:00–19:00 (Brasília · BRT)',
      },
      EUR: {
        pt: 'Atendimento ao vivo: Seg a Sex · 18h–22h (Lisboa)',
        en: 'Live hours: Mon–Fri · 18:00–22:00 (Lisbon / WET)',
      },
      USD: {
        pt: 'Atendimento ao vivo: Seg a Sex · 14h–18h EST',
        en: 'Live hours: Mon–Fri · 2:00 PM – 6:00 PM EST',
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
      pt: 'Site/EPK interativo, fotos editoriais com IA e identidade visual para DJs e produtores. Pagamento único, zero mensalidade.',
      en: 'Interactive EPK, AI editorial photos, and visual identity for DJs & producers. One-time payment, zero monthly fees.',
    },
    primaryCta: {
      pt: 'Ver planos',
      en: 'See pricing',
    },
    secondaryCta: {
      pt: 'Ver case real',
      en: 'View live case',
    },
    showcaseCaption: {
      pt: 'Case real · ilker G',
      en: 'Live case · ilker G',
    },
    mockupUrlLabel: {
      pt: 'ilkerg.netlify.app',
      en: 'ilkerg.netlify.app',
    },
  },

  highlights: [
    {
      id: 'delivery',
      icon: 'clock',
      title: {
        pt: '3–6 dias úteis',
        en: '3–6 business days',
      },
      description: {
        pt: 'Entrega rápida após o briefing.',
        en: 'Fast launch right after briefing.',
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
        pt: 'Pagamento único com hospedagem grátis.',
        en: 'One-time fee with free hosting.',
      },
    },
    {
      id: 'ai-visuals',
      icon: 'sparkles',
      title: {
        pt: 'Fotos com IA',
        en: 'AI editorial photos',
      },
      description: {
        pt: 'Visual de estúdio sem ensaio.',
        en: 'Studio look without a photoshoot.',
      },
    },
    {
      id: 'bookings',
      icon: 'sliders',
      title: {
        pt: 'Pronto para bookings',
        en: 'Booking-ready',
      },
      description: {
        pt: 'Áudio, bio e contato em 1 link.',
        en: 'Audio, bio & contact in 1 link.',
      },
    },
  ],

  beforeAfter: {
    eyebrow: {
      pt: 'A REGRA DOS 5 SEGUNDOS',
      en: 'THE 5-SECOND RULE',
    },
    title: {
      pt: 'Em 5 segundos, o contratante julga o valor do seu cachê.',
      en: 'In 5 seconds, promoters judge your booking value.',
    },
    subtitle: {
      pt: 'Links improvisados derrubam a percepção do seu som antes mesmo do play.',
      en: 'Messy links hurt your perceived value before they even press play.',
    },
    before: {
      tag: { pt: 'ANTES', en: 'BEFORE' },
      title: {
        pt: 'Linktree genérico / links soltos',
        en: 'Generic Linktree & scattered links',
      },
      wireframeItems: {
        pt: [
          'SoundCloud sem organização',
          'Pasta de fotos antiga no Drive',
          'Link solto para WhatsApp',
        ],
        en: [
          'Unorganized SoundCloud link',
          'Old Drive photo folder',
          'Generic DM button',
        ],
      },
      points: {
        pt: [
          'Botões frios sem identidade nem impacto visual.',
          'Fotos casuais que parecem projeto iniciante.',
          'Mais vácuo de bookers e cachê pressionado para baixo.',
        ],
        en: [
          'Cold button list with zero visual identity.',
          'Casual photos that read like a hobbyist.',
          'Fewer replies and weaker fee leverage.',
        ],
      },
    },
    after: {
      tag: { pt: 'DEPOIS · PADRÃO INTEGRA', en: 'AFTER · INTEGRA STANDARD' },
      title: {
        pt: 'Press Kit estruturado da Integra',
        en: 'Structured Integra Press Kit (EPK)',
      },
      wireframeHeader: {
        pt: 'EPK OFICIAL · MARCA + PLAYER',
        en: 'OFFICIAL EPK · BRAND + AUDIO',
      },
      wireframePills: {
        pt: ['Fotos IA', 'Sets por Vertente', 'Booking Direto'],
        en: ['AI Photos', 'Genre Tabs', 'Direct Booking'],
      },
      points: {
        pt: [
          'Autoridade imediata logo na primeira dobra.',
          'Áudio direto na página sem sair para outros apps.',
          'Mais respostas de clubes, festas e selos.',
        ],
        en: [
          'Immediate authority right above the fold.',
          'Audio previews play directly inside the page.',
          'Faster replies from clubs, events, and labels.',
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
      pt: 'Os 4 pilares do seu posicionamento',
      en: 'The 4 pillars of your positioning',
    },
    subtitle: {
      pt: 'Tudo o que transforma um perfil comum em projeto pronto para fechar datas.',
      en: 'Everything that turns a casual profile into a booking-ready brand.',
    },
    items: [
      {
        id: 'epk',
        number: '01',
        icon: 'globe',
        title: {
          pt: 'Site / EPK interativo',
          en: 'Interactive Website / EPK',
        },
        description: {
          pt: 'Rápido no celular, com player de prévias, vertentes e booking direto.',
          en: 'Mobile-first hub with audio previews, genre tabs, and direct booking.',
        },
      },
      {
        id: 'ai-photos',
        number: '02',
        icon: 'camera',
        title: {
          pt: 'Fotos editoriais com IA',
          en: 'AI Editorial Photos',
        },
        description: {
          pt: 'Retratos realistas de estúdio e palco a partir de fotos simples do celular.',
          en: 'Natural studio and stage portraits generated from smartphone photos.',
        },
      },
      {
        id: 'identity-bio',
        number: '03',
        icon: 'penTool',
        title: {
          pt: 'Identidade & Bio estratégica',
          en: 'Identity & Strategic Bio',
        },
        description: {
          pt: 'Logo/monograma, paleta coesa, bio profissional e destaques no Instagram.',
          en: 'Logo/monogram, color palette, sharp bio, and IG highlight structure.',
        },
      },
      {
        id: 'pdf-rider',
        number: '04',
        icon: 'fileCheck',
        title: {
          pt: 'Press Kit PDF & Rider',
          en: 'PDF Press Kit & Rider',
        },
        description: {
          pt: 'PDF clicável para propostas comerciais e seção técnica pronta para eventos.',
          en: 'Clickable PDF deck for pitches plus stage-ready technical specifications.',
        },
      },
    ],
    reassuranceBanner: {
      pt: 'Funciona mesmo sem ensaio fotográfico ou músicas lançadas.',
      en: 'Works even without a studio photoshoot or released tracks yet.',
    },
  },

  portfolioSection: {
    eyebrow: {
      pt: 'PORTFÓLIO · PROJETO REAL',
      en: 'PORTFOLIO · LIVE CASE',
    },
    title: {
      pt: 'Um projeto real que prova o padrão INTEGRA',
      en: 'A real project proving the INTEGRA standard',
    },
    subtitle: {
      pt: 'Navegue pelas telas abaixo ou abra o site ao vivo.',
      en: 'Browse the screens below or open the live site.',
    },
    zoomHint: {
      pt: 'Ampliar',
      en: 'Expand',
    },
    builtTitle: {
      pt: 'Destaques do projeto',
      en: 'Project highlights',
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
        pt: 'EPK Interativo · Belém, PA',
        en: 'Interactive EPK · Belém, Brazil',
      },
      liveUrl: 'https://ilkerg.netlify.app',
      summary: {
        pt: 'Press Kit autoral com estética tátil de hardware, tema claro/escuro, player próprio e modal direto para fechar datas.',
        en: 'Custom EPK with tactile audio-hardware design, light/dark toggle, built-in player, and direct booking modal.',
      },
      deliverables: {
        pt: [
          'Botões 3D táteis + tema Claro e Escuro',
          'Moeda metálica 3D "IG" animada no topo',
          'Abas por vertente (Hardcore, Hi-Tech e Deep House)',
          'Player com ondas sonoras + modal "Reservar Data"',
        ],
        en: [
          'Tactile 3D buttons + Light & Dark switcher',
          'Animated 3D metallic "IG" emblem',
          'Dynamic genre tabs (Hardcore, Hi-Tech & Deep House)',
          'Custom waveform player + "Reservar Data" modal',
        ],
      },
      customProjectNote: {
        pt: 'Cada artista recebe identidade e estrutura exclusivas — nunca um template pronto.',
        en: 'Every artist receives custom identity and structure — never a rigid template.',
      },
      screens: [
        {
          id: 'capa-desktop',
          tabLabel: { pt: 'Capa Desktop', en: 'Desktop Cover' },
          caption: {
            pt: 'Navbar 3D com tema Claro/Escuro, moeda "IG" animada e retrato em cor real.',
            en: '3D navbar with Light/Dark toggle, animated "IG" coin, and full-color portrait.',
          },
          imageSrc: '/portfolio/ilkerg-capa-desktop.png',
          aspect: 'desktop',
          fallbackVariant: 'desktop-hero',
        },
        {
          id: 'player-vertentes',
          tabLabel: { pt: 'Player & Vertentes', en: 'Player & Genres' },
          caption: {
            pt: 'Player com waveforms (CROJJ · Don’t Lose Your Essence) e abas de vertente.',
            en: 'Waveform player (CROJJ · Don’t Lose Your Essence) and dynamic genre tabs.',
          },
          imageSrc: '/portfolio/ilkerg-player-vertentes.png',
          aspect: 'desktop',
          fallbackVariant: 'player-genres',
        },
        {
          id: 'mobile',
          tabLabel: { pt: 'Mobile', en: 'Mobile View' },
          caption: {
            pt: 'Leitura vertical rápida para quem abre direto pelo Instagram ou WhatsApp.',
            en: 'Fast vertical flow for promoters opening from Instagram or WhatsApp.',
          },
          imageSrc: '/portfolio/ilkerg-mobile.png',
          aspect: 'mobile',
          fallbackVariant: 'mobile-view',
        },
        {
          id: 'booking-social',
          tabLabel: { pt: 'Booking & Redes', en: 'Booking & Socials' },
          caption: {
            pt: 'Tiles 3D sociais, modal "Reservar Data" e cópia de e-mail em 1 clique.',
            en: '3D social tiles, "Reservar Data" booking modal, and 1-click email copy.',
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
      pt: 'PLANOS · ZERO MENSALIDADE',
      en: 'PRICING · ZERO MONTHLY FEES',
    },
    title: {
      pt: 'Pagamento único. Presença profissional.',
      en: 'One-time payment. Professional presence.',
    },
    subtitle: {
      pt: 'Mais acessível que um único ensaio fotográfico.',
      en: 'More affordable than a single studio photoshoot.',
    },

    anchoring: {
      label: {
        pt: 'Mercado:',
        en: 'Market:',
      },
      marketSide: {
        BR: {
          pt: 'Contratar separado: R$ 1.200 a R$ 2.500+',
          en: 'Hiring separately: R$ 1,200 to R$ 2,500+',
        },
        EUR: {
          pt: 'Contratar separado: €380 a €750+',
          en: 'Hiring separately: €380 to €750+',
        },
        USD: {
          pt: 'Contratar separado: $450 a $900+',
          en: 'Hiring separately: $450 to $900+',
        },
      },
      integraSide: {
        BR: {
          pt: 'Tudo na INTEGRA: a partir de R$ 199,90',
          en: 'All-in-one at INTEGRA: from R$ 199.90',
        },
        EUR: {
          pt: 'Tudo na INTEGRA: a partir de €59',
          en: 'All-in-one at INTEGRA: from €59',
        },
        USD: {
          pt: 'Tudo na INTEGRA: a partir de $89',
          en: 'All-in-one at INTEGRA: from $89',
        },
      },
    },

    plans: [
      {
        id: 'essencial',
        name: { pt: 'Essencial', en: 'Essential' },
        tagline: {
          pt: 'Para quem já tem fotos/logo e quer o site/EPK no ar rápido.',
          en: 'For artists with existing visuals who need an official EPK fast.',
        },
        turnaround: {
          pt: '3 dias úteis',
          en: '3 business days',
        },
        revisions: {
          pt: '1 revisão',
          en: '1 revision',
        },
        ctaLabel: {
          pt: 'Escolher Essencial',
          en: 'Choose Essential',
        },
        features: {
          pt: [
            'Site / EPK responsivo (até 6 blocos)',
            'Player de áudio/vídeo e links oficiais',
            'Botão direto de booking (WhatsApp/e-mail)',
            'Hospedagem grátis inclusa',
            '30 dias de suporte pós-entrega',
          ],
          en: [
            'Responsive Website / EPK (up to 6 sections)',
            'Audio/video player & streaming links',
            'Direct booking button (WhatsApp/email)',
            'Fast free hosting included',
            '30 days of post-launch support',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 199,90',
              suffix: 'no Pix',
              secondaryLine: '50/50: 2x R$ 99,95 · ou R$ 220 no cartão',
            },
            en: {
              main: 'R$ 199.90',
              suffix: 'via Pix',
              secondaryLine: '50/50: 2x R$ 99.95 · or R$ 220 by card',
            },
          },
          EUR: {
            pt: {
              main: '€59',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Hospedagem inclusa',
            },
            en: {
              main: '€59',
              suffix: 'one-time',
              secondaryLine: 'Zero monthly fees · Hosting included',
            },
          },
          USD: {
            pt: {
              main: '$89',
              suffix: 'pagamento único',
              secondaryLine: 'Sem mensalidade · Hospedagem inclusa',
            },
            en: {
              main: '$89',
              suffix: 'one-time',
              secondaryLine: 'Zero monthly fees · Hosting included',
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
          pt: 'Imagem + site completo para elevar sua percepção de valor.',
          en: 'Visual direction + full EPK to elevate your booking value.',
        },
        turnaround: {
          pt: '4 dias úteis',
          en: '4 business days',
        },
        revisions: {
          pt: '2 revisões',
          en: '2 revisions',
        },
        ctaLabel: {
          pt: 'Quero o Kit Artista Pronto',
          en: 'Get Ready Artist Kit',
        },
        features: {
          pt: [
            'Site / EPK interativo completo',
            'Até 4 fotos editoriais com IA em cor real',
            'Logo / monograma + paleta visual',
            'Bio estratégica + guia de destaques IG',
            'Hospedagem grátis + 30 dias de suporte',
          ],
          en: [
            'Full custom interactive Website / EPK',
            'Up to 4 full-color AI editorial photos',
            'Artist logo / monogram + color palette',
            'Promoter bio + IG highlights guide',
            'Free hosting + 30 days of support',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 297,00',
              suffix: 'no Pix',
              secondaryLine: '50/50: 2x R$ 148,50 · ou R$ 327 no cartão',
            },
            en: {
              main: 'R$ 297.00',
              suffix: 'via Pix',
              secondaryLine: '50/50: 2x R$ 148.50 · or R$ 327 by card',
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
              suffix: 'one-time',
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
              suffix: 'one-time',
              secondaryLine: 'Zero monthly fees · Best overall value',
            },
          },
        },
      },
      {
        id: 'presenca-pro',
        name: { pt: 'Presença Pro', en: 'Pro Presence' },
        tagline: {
          pt: 'Pacote máximo com Rider, PDF clicável, vetores e domínio próprio.',
          en: 'Complete flagship kit with Rider, clickable PDF, vectors & domain.',
        },
        turnaround: {
          pt: '5–6 dias úteis',
          en: '5–6 business days',
        },
        revisions: {
          pt: '2 revisões',
          en: '2 revisions',
        },
        ctaLabel: {
          pt: 'Escolher Presença Pro',
          en: 'Choose Pro Presence',
        },
        features: {
          pt: [
            'Site completo + seção/modal de Rider Técnico',
            'Até 8 fotos com IA + Logo em PNG e vetor',
            'Press Kit em PDF clicável (3–5 págs.)',
            '2 templates sociais + capas de destaques IG',
            'Configuração de domínio próprio inclusa',
          ],
          en: [
            'Full EPK + dedicated Technical Rider section',
            'Up to 8 AI photos + PNG & vector brand kit',
            'Clickable PDF Press Kit (3–5 pages)',
            '2 social templates + IG highlight covers',
            'Custom domain DNS setup included',
          ],
        },
        pricing: {
          BR: {
            pt: {
              main: 'R$ 447,00',
              suffix: 'no Pix',
              secondaryLine: '50/50: 2x R$ 223,50 · ou R$ 489 no cartão',
            },
            en: {
              main: 'R$ 447.00',
              suffix: 'via Pix',
              secondaryLine: '50/50: 2x R$ 223.50 · or R$ 489 by card',
            },
          },
          EUR: {
            pt: {
              main: '€149',
              suffix: 'pagamento único',
              secondaryLine: 'Web EPK + PDF interativo + Rider',
            },
            en: {
              main: '€149',
              suffix: 'one-time',
              secondaryLine: 'Web EPK + interactive PDF + Rider',
            },
          },
          USD: {
            pt: {
              main: '$229',
              suffix: 'pagamento único',
              secondaryLine: 'Web EPK + PDF interativo + Rider',
            },
            en: {
              main: '$229',
              suffix: 'one-time',
              secondaryLine: 'Web EPK + interactive PDF + Rider',
            },
          },
        },
      },
    ] as PlanItem[],

    paymentMethods: {
      label: {
        pt: 'Pagamento:',
        en: 'Payment:',
      },
      methods: {
        BR: {
          pt: ['Pix', 'Pix 50/50', 'Cartão'],
          en: ['Pix', '50/50 Split', 'Card'],
        },
        EUR: {
          pt: ['Cartão', 'Apple Pay', 'PayPal'],
          en: ['Card', 'Apple Pay', 'PayPal'],
        },
        USD: {
          pt: ['Card', 'Apple Pay', 'Google Pay', 'PayPal'],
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
        pt: 'Itens individuais para contratar separado ou adicionar depois:',
        en: 'Individual assets available separately or as future add-ons:',
      },
      ctaLabel: {
        pt: 'Pedir no WhatsApp',
        en: 'Order on WhatsApp',
      },
      items: [
        {
          id: 'ai-photos',
          name: { pt: 'Fotos editoriais com IA (4 fotos)', en: 'AI Editorial Photos (4 pack)' },
          detail: {
            pt: 'Fidelidade ao seu rosto em cor real',
            en: 'True-to-life studio/stage likeness',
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
            pt: 'Alta resolução com fundo transparente',
            en: 'High-res PNG with transparent background',
          },
          price: {
            BR: { pt: 'R$ 79,90', en: 'R$ 79.90' },
            EUR: { pt: '€29', en: '€29' },
            USD: { pt: '$39', en: '$39' },
          },
        },
        {
          id: 'pdf-epk',
          name: { pt: 'Press Kit em PDF clicável', en: 'Clickable PDF Press Kit' },
          detail: {
            pt: '3 a 5 páginas prontas para envio',
            en: '3–5 pages ready for email/WhatsApp',
          },
          price: {
            BR: { pt: 'R$ 99,90', en: 'R$ 99.90' },
            EUR: { pt: '€35', en: '€35' },
            USD: { pt: '$49', en: '$49' },
          },
        },
        {
          id: 'bio-ig',
          name: { pt: 'Bio estratégica & destaques IG', en: 'Strategic Bio & IG Highlights' },
          detail: {
            pt: 'Perfil organizado para contratantes',
            en: 'Profile structured for promoters',
          },
          price: {
            BR: { pt: 'R$ 49,90', en: 'R$ 49.90' },
            EUR: { pt: '€19', en: '€19' },
            USD: { pt: '$25', en: '$25' },
          },
        },
        {
          id: 'domain-setup',
          name: { pt: 'Apontamento de domínio próprio', en: 'Custom Domain DNS Setup' },
          detail: {
            pt: 'Configuração DNS + HTTPS ativo',
            en: 'DNS pointing + SSL activation',
          },
          price: {
            BR: { pt: 'R$ 39,90', en: 'R$ 39.90' },
            EUR: { pt: '€15', en: '€15' },
            USD: { pt: '$19', en: '$19' },
          },
        },
        {
          id: 'single-edit',
          name: { pt: 'Atualização pontual avulsa', en: 'Single On-Demand Update' },
          detail: {
            pt: 'Troca de faixas, fotos ou textos',
            en: 'Swap tracks, photos, or copy anytime',
          },
          price: {
            BR: { pt: 'R$ 35–50', en: 'R$ 35–50' },
            EUR: { pt: '€12–18', en: '€12–18' },
            USD: { pt: '$15–25', en: '$15–25' },
          },
        },
        {
          id: 'monthly-care',
          name: { pt: 'Manutenção mensal (opcional)', en: 'Monthly Care (optional)' },
          detail: {
            pt: 'Para quem atualiza agenda toda semana',
            en: 'For artists updating dates weekly',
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
        pt: 'Regras rápidas de escopo:',
        en: 'Quick scope notes:',
      },
      items: {
        pt: [
          'Prazo conta após envio do briefing e materiais.',
          'Revisões conforme o plano; no 50/50 a publicação final sai após a 2ª metade.',
          'Domínio próprio (.com / .com.br) é opcional e registrado à parte em seu nome.',
          '30 dias de suporte inclusos para funcionamento e ajustes leves.',
        ],
        en: [
          'Turnaround starts once briefing and base files are received.',
          'Revisions per plan; 50/50 final release occurs after the second half.',
          'Custom domain (.com) is optional and registered separately in your name.',
          '30-day support covers technical stability and minor text/link tweaks.',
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
      pt: 'No ar em 3 passos simples',
      en: 'Live in 3 simple steps',
    },
    steps: [
      {
        number: '01',
        title: {
          pt: '1. Escolha e confirmação',
          en: '1. Pick & confirm',
        },
        description: {
          pt: 'Escolha seu plano no WhatsApp (ou tire dúvidas em 15 min no Meet).',
          en: 'Confirm your plan on WhatsApp (or book a quick 15-min Meet chat).',
        },
      },
      {
        number: '02',
        title: {
          pt: '2. Briefing e produção',
          en: '2. Briefing & build',
        },
        description: {
          pt: 'Envie seus links e fotos pelo celular. Criamos visual, textos e código.',
          en: 'Send your links and casual photos. We craft visuals, copy, and code.',
        },
      },
      {
        number: '03',
        title: {
          pt: '3. Entrega + 30 dias de apoio',
          en: '3. Launch + 30-day support',
        },
        description: {
          pt: 'Você aprova a prévia, publicamos seu link oficial e damos 30 dias de suporte.',
          en: 'Approve your preview, go live with free hosting, and get 30-day support.',
        },
      },
    ],
  },

  faq: {
    eyebrow: {
      pt: 'DÚVIDAS',
      en: 'FAQ',
    },
    title: {
      pt: 'Perguntas rápidas',
      en: 'Quick answers',
    },
    items: [
      {
        q: {
          pt: 'Tem alguma mensalidade para manter o site no ar?',
          en: 'Is there any monthly fee to keep the site online?',
        },
        a: {
          pt: 'Não. O pagamento é único com hospedagem gratuita inclusa. Você só paga taxa anual externa (~R$ 40–70/ano) se quiser registrar um domínio próprio (.com ou .com.br) em seu nome.',
          en: 'No. Every plan is a one-time fee with free hosting included. You only pay ~$10–14/year externally if you choose a custom .com domain in your own name.',
        },
      },
      {
        q: {
          pt: 'Funciona se eu ainda não tiver ensaio ou músicas lançadas?',
          en: 'Can I do this without a photoshoot or released tracks?',
        },
        a: {
          pt: 'Sim. Criamos fotos editoriais com IA a partir de fotos simples do seu celular e destacamos seus sets, prévias do SoundCloud ou vídeos de pista.',
          en: 'Yes. We create realistic AI portraits from casual phone photos and highlight your DJ sets, SoundCloud previews, or live clips.',
        },
      },
      {
        q: {
          pt: 'As fotos com IA mudam meu rosto?',
          en: 'Do the AI photos alter my facial features?',
        },
        a: {
          pt: 'Não. Preservamos seus traços reais e cores naturais, ajustando apenas iluminação, postura e estética de estúdio/palco.',
          en: 'No. We preserve your real facial features and natural colors, enhancing only studio/stage lighting and framing.',
        },
      },
      {
        q: {
          pt: 'Como funciona o pagamento no Brasil e no exterior?',
          en: 'How does payment work in Brazil and abroad?',
        },
        a: {
          pt: 'No Brasil: Pix à vista, Pix 50/50 (metade no início + metade na aprovação) ou cartão. Europa e exterior: pagamento único via Cartão, Apple Pay, Google Pay ou PayPal.',
          en: 'Brazil: Pix, 50/50 split Pix, or card. Europe & worldwide: secure one-time payment via Card, Apple Pay, Google Pay, or PayPal.',
        },
      },
      {
        q: {
          pt: 'Como atualizo músicas ou agenda depois?',
          en: 'How do I update tracks or dates later?',
        },
        a: {
          pt: 'Nos primeiros 30 dias ajustes leves estão inclusos. Depois, seu site segue grátis no ar e você pode pedir atualizações avulsas sob demanda sem assinatura.',
          en: 'Minor tweaks are covered for 30 days. After that, your site stays free online and you can request low-cost updates whenever needed.',
        },
      },
      {
        q: {
          pt: 'Posso tirar dúvidas antes de escolher o plano?',
          en: 'Can we chat before I choose a plan?',
        },
        a: {
          pt: 'Claro. Chame no WhatsApp ou clique em "Agendar 15 min no Meet" abaixo para avaliarmos juntos seu momento atual.',
          en: 'Of course. Message us on WhatsApp or click "Book 15 min on Meet" below so we can recommend the best fit.',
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
      pt: 'Inicie seu Press Kit agora no WhatsApp ou agende 15 min rápidos no Meet.',
      en: 'Start your Press Kit now on WhatsApp or book a quick 15-min Meet call.',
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
