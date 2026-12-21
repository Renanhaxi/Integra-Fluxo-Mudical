import React, { useState } from 'react';
import { ArrowUpRight, Play, Pause, Copy } from 'lucide-react';
import { Language } from '../data/siteConfig';

export type FallbackVariant =
  | 'desktop-hero'
  | 'player-genres'
  | 'mobile-view'
  | 'booking-social';

interface PortfolioScreenMediaProps {
  src: string;
  alt: string;
  variant: FallbackVariant;
  lang: Language;
  eager?: boolean;
  className?: string;
}

const EDITORIAL_PORTRAIT_SRC = '/portfolio/ilkerg-artist-photo.jpg';

/**
 * SoundCloud-style vertical bar waveform matching the real ilkerg.netlify.app deck.
 */
const TactileWaveform: React.FC<{ progress?: number; bars?: number; light?: boolean }> = ({
  progress = 0.44,
  bars = 36,
  light = true,
}) => {
  const heights = [
    26, 48, 66, 38, 86, 62, 95, 50, 74, 88, 36, 68, 92, 58, 44, 78, 62, 84, 46,
    70, 56, 82, 42, 64, 34, 58, 76, 48, 68, 52, 38, 60, 44, 30, 52, 34,
  ];
  const activeCount = Math.floor(bars * progress);
  return (
    <div className="flex h-6 items-center gap-[2px]" aria-hidden="true">
      {heights.slice(0, bars).map((h, i) => (
        <span
          key={i}
          style={{ height: `${h}%` }}
          className={`w-[2.5px] rounded-full ${
            i < activeCount
              ? 'bg-[#FF5500]'
              : light
              ? 'bg-[#C8C8C0]'
              : 'bg-[#383842]'
          }`}
        />
      ))}
    </div>
  );
};

const MetallicCoinIG: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => (
  <span
    className={`inline-flex shrink-0 items-center justify-center rounded-xl font-display font-black tracking-tight text-white shadow-[0_6px_14px_rgba(0,0,0,0.32),inset_0_1px_1px_rgba(255,255,255,0.28)] border border-[#B6B6BE]/60 ${
      size === 'sm' ? 'h-8 w-8 text-xs' : 'h-11 w-11 text-lg'
    }`}
    style={{
      background: 'linear-gradient(145deg, #2D2D34 0%, #111114 55%, #070709 100%)',
    }}
  >
    IG
  </span>
);

export const PortfolioScreenMedia: React.FC<PortfolioScreenMediaProps> = ({
  src,
  alt,
  variant,
  lang,
  eager = false,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }

  // 1. Mobile View — Faithful tactile Light Theme mobile preview of ilkerg.netlify.app
  if (variant === 'mobile-view') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F5F5F2] p-2.5 text-left text-[#0D0D0F] select-none">
        {/* Floating Mini Pill Nav */}
        <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-1.5 shadow-[0_3px_0_#C4C4BC,0_6px_14px_rgba(0,0,0,0.08)]">
          <span className="font-display text-[11px] font-black tracking-tight text-[#0D0D0F]">
            ILKER G
          </span>
          <span className="rounded-full border border-black/15 bg-[#EFEFEA] px-1.5 py-0.5 font-mono text-[7px] font-semibold">
            ◐ {lang === 'pt' ? 'ESCURO' : 'DARK'}
          </span>
        </div>

        {/* Hero Compact Row */}
        <div className="my-1.5 flex items-center gap-2 px-0.5">
          <MetallicCoinIG size="sm" />
          <div className="min-w-0 leading-none">
            <div className="font-display text-lg font-black tracking-tight text-[#0D0D0F]">
              ILKER G
            </div>
            <div className="mt-0.5 truncate font-mono text-[7px] uppercase text-[#666670]">
              DJ &amp; Produtor · Belém, PA
            </div>
          </div>
        </div>

        {/* Editorial Portrait Frame */}
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-black/10 bg-[#E2E2DC]">
          <img
            src={EDITORIAL_PORTRAIT_SRC}
            alt="ilker G"
            className="h-full w-full object-cover object-[50%_20%]"
          />
        </div>

        {/* Genre Pills */}
        <div className="mt-1.5 flex gap-1">
          <span className="flex-1 rounded-md bg-[#E61E2E] py-1 text-center font-mono text-[6.5px] font-bold text-white shadow-[0_2px_0_#7E0A14]">
            HARDCORE
          </span>
          <span className="flex-1 rounded-md bg-[#F2B705] py-1 text-center font-mono text-[6.5px] font-bold text-[#161300] shadow-[0_2px_0_#8F6B00]">
            HI-TECH
          </span>
          <span className="flex-1 rounded-md bg-[#1D6FEB] py-1 text-center font-mono text-[6.5px] font-bold text-white shadow-[0_2px_0_#0B3A82]">
            DEEP
          </span>
        </div>

        {/* Mini SoundCloud Player */}
        <div className="mt-1.5 rounded-lg bg-white p-2 shadow-[0_3px_0_#C8C8C0]">
          <div className="mb-1 flex items-center justify-between text-[8px]">
            <span className="inline-flex items-center gap-1 font-display font-bold text-[#0D0D0F]">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5500] text-white">
                <Play className="h-2 w-2 fill-current ml-[0.5px]" />
              </span>
              CROJJ
            </span>
            <span className="font-mono text-[7px] text-[#666670]">4:28</span>
          </div>
          <TactileWaveform bars={22} progress={0.45} light />
        </div>
      </div>
    );
  }

  // 2. Player & Vertentes — Exact Hardcore / Hi-Tech / Deep House + CROJJ / Don't Lose Your Essence
  if (variant === 'player-genres') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F2F2EE] p-4 sm:p-6 text-left text-[#0D0D0F] select-none">
        {/* Top Row: Title + Tactile Colored Genre Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight leading-none">
              SONORIDADE.
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#3A3A42] border border-black/10">
              <span className="h-1.5 w-1.5 rounded-full bg-[#17E860]" />
              CLIQUE PARA ESCUTAR
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="rounded-md bg-gradient-to-b from-[#FF3B4B] to-[#D91426] px-2.5 py-1 font-mono text-[9px] font-bold text-white shadow-[0_3px_0_#7E0A14]">
              HARDCORE
            </span>
            <span className="rounded-md bg-gradient-to-b from-[#FFDD33] to-[#F2B705] px-2.5 py-1 font-mono text-[9px] font-bold text-[#161300] shadow-[0_3px_0_#8F6B00]">
              HI-TECH
            </span>
            <span className="rounded-md bg-gradient-to-b from-[#4393FF] to-[#1D6FEB] px-2.5 py-1 font-mono text-[9px] font-bold text-white shadow-[0_3px_0_#0B3A82]">
              DEEP HOUSE
            </span>
          </div>
        </div>

        {/* Two Stacked Tactile SoundCloud-Style Track Cards */}
        <div className="my-3 space-y-2.5">
          {/* Track 1: CROJJ */}
          <div className="rounded-xl border border-black/10 bg-white p-3 sm:p-3.5 shadow-[0_4px_0_#C8C8C0,0_10px_20px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FF7024] to-[#FF5500] text-white shadow-[0_3px_0_#9E3400]">
                <Pause className="h-4 w-4 fill-current" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-base sm:text-lg font-black uppercase leading-none text-[#0D0D0F]">
                      CROJJ
                    </span>
                    <span className="rounded bg-[#EFEFEA] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#3A3A42]">
                      DARK / FOREST
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#FF5500]">
                    1:54 / 4:28
                  </span>
                </div>
                <div className="mt-1.5">
                  <TactileWaveform bars={36} progress={0.44} light />
                </div>
              </div>
            </div>
          </div>

          {/* Track 2: DON'T LOSE YOUR ESSENCE */}
          <div className="rounded-xl border border-black/10 bg-white p-3 sm:p-3.5 shadow-[0_4px_0_#C8C8C0,0_10px_20px_rgba(0,0,0,0.06)]">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#FFFFFF] to-[#E3E3DD] text-[#0D0D0F] border border-black/15 shadow-[0_3px_0_#B8B8B0]">
                <Play className="h-4 w-4 fill-current ml-0.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="truncate font-display text-base sm:text-lg font-black uppercase leading-none text-[#0D0D0F]">
                      DON&apos;T LOSE YOUR ESSENCE
                    </span>
                    <span className="hidden sm:inline rounded bg-[#EFEFEA] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#3A3A42] shrink-0">
                      MINIMAL / DEEP TECH
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-[#666670] shrink-0">
                    0:00 / 5:18
                  </span>
                </div>
                <div className="mt-1.5">
                  <TactileWaveform bars={36} progress={0.04} light />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note referencing Cabanus dynamic story card */}
        <div className="flex items-center justify-between border-t border-black/10 pt-2.5 text-[10px]">
          <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-[#E61E2E]">
            <span className="h-2 w-2 rounded-full bg-[#E61E2E]" />
            HARDCORE · CABANUS (2024)
          </span>
          <span className="font-mono font-semibold text-[#FF5500]">
            SOUNDCLOUD ↗
          </span>
        </div>
      </div>
    );
  }

  // 3. Booking & Socials — Mirrors the real "REDES & CONTATO" band from ilkerg.netlify.app
  if (variant === 'booking-social') {
    return (
      <div className="flex h-full w-full items-center justify-between gap-5 bg-[#ECECE7] p-5 sm:p-7 text-left text-[#0D0D0F] select-none">
        <div className="flex-1 space-y-3.5">
          <div>
            <div className="font-display text-2xl sm:text-3xl font-black uppercase leading-[0.88] tracking-tight text-[#0D0D0F]">
              REDES &amp; CONTATO.
            </div>
            <p className="mt-1.5 text-[10.5px] leading-snug text-[#3A3A42] max-w-[260px]">
              Propostas, collabs, lançamentos e convites diretos sem burocracia.
            </p>
          </div>

          {/* Real 3D Gradient Social Tiles */}
          <div className="grid grid-cols-2 gap-2.5 max-w-[270px]">
            <div
              className="flex aspect-[1.25/1] flex-col items-center justify-center gap-1 rounded-xl text-white shadow-[0_4px_0_#690845,0_10px_20px_rgba(0,0,0,0.14)]"
              style={{
                background: 'linear-gradient(135deg, #FF7A00 0%, #FF0069 52%, #9B1FE8 100%)',
              }}
            >
              <span className="font-mono text-[9px] font-bold tracking-wider">INSTAGRAM</span>
            </div>
            <div
              className="flex aspect-[1.25/1] flex-col items-center justify-center gap-1 rounded-xl text-white shadow-[0_4px_0_#8A2800,0_10px_20px_rgba(0,0,0,0.14)]"
              style={{
                background: 'linear-gradient(180deg, #FF7B29 0%, #FF5500 58%, #E04300 100%)',
              }}
            >
              <span className="font-mono text-[9px] font-bold tracking-wider">SOUNDCLOUD</span>
            </div>
          </div>

          {/* Tactile Contact Dock */}
          <div className="space-y-2 max-w-[270px]">
            <div className="flex items-center justify-between rounded-xl bg-gradient-to-b from-[#25252A] to-[#101013] px-3.5 py-2.5 text-white shadow-[0_4px_0_#000000]">
              <div>
                <div className="font-display text-sm font-black uppercase leading-none">
                  RESERVAR DATA
                </div>
                <div className="text-[8.5px] text-white/65">
                  Abrir modal de proposta
                </div>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
            </div>

            <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-3.5 py-2 shadow-[0_3px_0_#B8B8B0]">
              <div>
                <div className="font-display text-xs font-black uppercase leading-none text-[#0D0D0F]">
                  COPIAR E-MAIL
                </div>
                <div className="font-mono text-[8px] text-[#666670]">
                  studioreklichannel@gmail.com
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#EFEFEA] px-2 py-0.5 font-mono text-[8px] font-bold text-[#0D0D0F]">
                <Copy className="h-2.5 w-2.5" />
                COPIAR
              </span>
            </div>
          </div>
        </div>

        {/* Right Editorial Portrait */}
        <div className="hidden sm:block h-full w-[38%] overflow-hidden rounded-2xl border border-black/12 bg-[#E2E2DC] shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
          <img
            src={EDITORIAL_PORTRAIT_SRC}
            alt="ilker G portrait"
            className="h-full w-full object-cover object-[50%_18%]"
          />
        </div>
      </div>
    );
  }

  // 4. Default: Desktop Hero — Faithful Light Editorial tactile layout of ilkerg.netlify.app
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F7F7F4] p-4 sm:p-5 text-left text-[#0D0D0F] select-none">
      {/* Floating 3D Pill Navbar */}
      <div className="flex items-center justify-between rounded-xl bg-white/95 px-3.5 py-2 shadow-[0_4px_0_#C4C4BC,0_10px_22px_rgba(0,0,0,0.08)]">
        <span className="font-display text-xs font-black tracking-tight text-[#0D0D0F]">
          ILKER G
        </span>
        <div className="hidden sm:flex items-center gap-3.5 font-mono text-[8.5px] font-medium uppercase tracking-wider text-[#3A3A42]">
          <span>QUEM SOU</span>
          <span>SONORIDADE</span>
          <span>EXPANSÃO</span>
          <span>REDES</span>
        </div>
        <span className="rounded-full border border-black/15 bg-gradient-to-b from-white to-[#E3E3DD] px-2.5 py-0.5 font-mono text-[8px] font-bold text-[#0D0D0F] shadow-[0_2px_0_#B8B8B0]">
          ◐ ESCURO
        </span>
      </div>

      {/* Main 2-Column Hero matching ilkerg.netlify.app */}
      <div className="my-auto grid grid-cols-12 items-center gap-4 pt-2">
        <div className="col-span-7 space-y-2.5">
          <div className="flex items-center gap-2.5">
            <MetallicCoinIG />
            <div className="font-display text-3xl sm:text-[2.6rem] font-black uppercase leading-[0.84] tracking-tight text-[#0D0D0F]">
              ILKER G
            </div>
          </div>

          <div className="font-sans text-[11px] font-semibold text-[#0D0D0F]">
            Ilker Gabriel · DJ &amp; Produtor Musical · Belém, PA
          </div>

          <p className="hidden sm:block text-[10px] leading-relaxed text-[#3A3A42]">
            Entre o macio do low e a dureza do hard. Observo, misturo e busco hipnotizar quem ouve — seja no fone ou na pista.
          </p>

          <div className="border-l-[3px] border-[#0D0D0F] pl-2.5 font-mono text-[7.5px] sm:text-[8px] uppercase leading-relaxed tracking-wider text-[#666670]">
            Minimal · House · Acid House · Deep Tech · Psytrance · Dark · Forest
          </div>
        </div>

        {/* Right 4:3 Rounded Photo Frame */}
        <div className="col-span-5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-black/12 bg-[#E2E2DC] shadow-[0_14px_30px_rgba(0,0,0,0.14)]">
            <img
              src={EDITORIAL_PORTRAIT_SRC}
              alt="ilker G em apresentação"
              className="h-full w-full object-cover object-[50%_18%]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Mini Preview Strip showing Real Interactive Accent */}
      <div className="flex items-center justify-between border-t border-black/10 pt-2 font-mono text-[8.5px] text-[#666670]">
        <span>ilkerg.netlify.app · Tema Claro / Escuro nativo</span>
        <span className="font-semibold text-[#FF5500]">CROJJ · 4:28</span>
      </div>
    </div>
  );
};
