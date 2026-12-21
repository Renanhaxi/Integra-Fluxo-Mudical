# INTEGRA — Posicionamento Artístico & Press Kit (EPK)

Landing page oficial estática da **INTEGRA** voltada para posicionamento artístico, Press Kits interativos (EPK), fotos tratadas com IA, identidade visual e rider técnico para DJs, produtores musicais, beatmakers e artistas independentes.

## Stack
- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion + Lucide React**
- 100% estático (zero banco de dados, zero backend), pronto para deploy na **Vercel** ou **Netlify**.

## Como rodar localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Onde editar configurações, preços, textos e WhatsApp
Tudo está centralizado em [`src/data/siteConfig.ts`](src/data/siteConfig.ts):
- **`WHATSAPP_NUMBER`**: substitua `'55919XXXXXXXX'` pelo número oficial com DDI + DDD (apenas dígitos).
- **`cases[0].liveUrl`**: substitua `'https://COLE_URL_DO_ILKERG_AQUI'` pela URL real do Press Kit do **ilker G**.
- **`public/portfolio/`**: adicione os prints reais em cores naturais (`ilkerg-capa-desktop.png`, `ilkerg-player-vertentes.png`, `ilkerg-mobile.png`, `ilkerg-rider-tecnico.png`). Enquanto algum arquivo ainda não estiver na pasta, o site exibe automaticamente uma prévia visual rica em cor real.
- **`public/brand/`**: contém `integra-logo.svg` e `integra-mark.svg` (versão abreviada oficial `INTEGRA`).
