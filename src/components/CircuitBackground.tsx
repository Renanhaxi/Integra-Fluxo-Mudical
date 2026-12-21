import React, { useEffect, useRef } from 'react';

interface WireTrack {
  id: string;
  d: string;
  speed: number;
  offset: number;
  reverse?: boolean;
  color: 'white' | 'amber' | 'emerald';
  startNode: { cx: number; cy: number };
  endNode: { cx: number; cy: number };
}

/**
 * 14 calm static circuit wires over the dotted world map.
 * Each wire carries a single glowing round LED dot whose position responds
 * BOTH to a gentle autonomous drift AND directly to the user's scroll position
 * (scrolling down drives the LED dots forward; scrolling up reverses them).
 */
const WIRE_TRACKS: WireTrack[] = [
  {
    id: 'wire-top-left',
    d: 'M 48 118 H 245 L 298 171 H 468',
    speed: 0.085,
    offset: 0.12,
    color: 'white',
    startNode: { cx: 48, cy: 118 },
    endNode: { cx: 468, cy: 171 },
  },
  {
    id: 'wire-na-spine',
    d: 'M 175 232 H 330 L 385 287 H 524',
    speed: 0.068,
    offset: 0.48,
    color: 'amber',
    startNode: { cx: 175, cy: 232 },
    endNode: { cx: 524, cy: 287 },
  },
  {
    id: 'wire-us-uk',
    d: 'M 524 287 H 604 L 664 236 H 730',
    speed: 0.095,
    offset: 0.25,
    color: 'white',
    startNode: { cx: 524, cy: 287 },
    endNode: { cx: 730, cy: 236 },
  },
  {
    id: 'wire-br-eu',
    d: 'M 458 518 H 542 L 642 418 H 720 L 782 356 H 856',
    speed: 0.062,
    offset: 0.05,
    color: 'emerald',
    startNode: { cx: 458, cy: 518 },
    endNode: { cx: 856, cy: 356 },
  },
  {
    id: 'wire-eu-asia-upper',
    d: 'M 818 262 L 870 214 H 1044 L 1084 248 H 1150',
    speed: 0.075,
    offset: 0.62,
    color: 'amber',
    startNode: { cx: 818, cy: 262 },
    endNode: { cx: 1150, cy: 248 },
  },
  {
    id: 'wire-eu-eastasia',
    d: 'M 885 248 H 952 L 998 294 H 1120',
    speed: 0.082,
    offset: 0.34,
    reverse: true,
    color: 'white',
    startNode: { cx: 1120, cy: 294 },
    endNode: { cx: 885, cy: 248 },
  },
  {
    id: 'wire-siberia-edge',
    d: 'M 1077 187 L 1148 126 H 1410',
    speed: 0.071,
    offset: 0.78,
    color: 'white',
    startNode: { cx: 1077, cy: 187 },
    endNode: { cx: 1410, cy: 126 },
  },
  {
    id: 'wire-africa-india',
    d: 'M 870 434 H 938 L 1004 368 H 1082',
    speed: 0.092,
    offset: 0.19,
    color: 'emerald',
    startNode: { cx: 870, cy: 434 },
    endNode: { cx: 1082, cy: 368 },
  },
  {
    id: 'wire-left-mid',
    d: 'M 36 468 H 196 L 258 530 H 418',
    speed: 0.066,
    offset: 0.54,
    color: 'white',
    startNode: { cx: 36, cy: 468 },
    endNode: { cx: 418, cy: 530 },
  },
  {
    id: 'wire-sa-spine',
    d: 'M 418 420 L 478 480 V 605 L 535 662 H 650',
    speed: 0.064,
    offset: 0.81,
    reverse: true,
    color: 'amber',
    startNode: { cx: 650, cy: 662 },
    endNode: { cx: 418, cy: 420 },
  },
  {
    id: 'wire-asia-au',
    d: 'M 1055 345 H 1155 L 1225 415 V 535 L 1295 605 H 1405',
    speed: 0.058,
    offset: 0.27,
    color: 'white',
    startNode: { cx: 1055, cy: 345 },
    endNode: { cx: 1405, cy: 605 },
  },
  {
    id: 'wire-bottom-left',
    d: 'M 72 695 H 285 L 345 635 H 510',
    speed: 0.078,
    offset: 0.42,
    color: 'emerald',
    startNode: { cx: 72, cy: 695 },
    endNode: { cx: 510, cy: 635 },
  },
  {
    id: 'wire-bottom-mid',
    d: 'M 595 715 H 790 L 852 653 H 1045',
    speed: 0.072,
    offset: 0.68,
    reverse: true,
    color: 'white',
    startNode: { cx: 1045, cy: 653 },
    endNode: { cx: 595, cy: 715 },
  },
  {
    id: 'wire-top-bridge',
    d: 'M 540 124 H 745 L 795 174 H 965',
    speed: 0.088,
    offset: 0.15,
    color: 'amber',
    startNode: { cx: 540, cy: 124 },
    endNode: { cx: 965, cy: 174 },
  },
];

const LED_PALETTE = {
  white: { glow: '#FFFFFF', core: '#FFFFFF' },
  amber: { glow: '#FBBF24', core: '#FEF3C7' },
  emerald: { glow: '#34D399', core: '#D1FAE5' },
} as const;

export const CircuitBackground: React.FC = () => {
  const pathRefs = useRef<Array<SVGPathElement | null>>([]);
  const dotGroupRefs = useRef<Array<SVGGElement | null>>([]);
  const mapLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    let driftPhase = 0;
    let smoothScroll = window.scrollY;

    const lengths = WIRE_TRACKS.map((_, i) => pathRefs.current[i]?.getTotalLength() || 0);

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      driftPhase += dt;

      // Smoothly interpolate scroll for silky inertia without jank
      const targetScroll = window.scrollY;
      smoothScroll += (targetScroll - smoothScroll) * 0.12;

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollNorm = smoothScroll / maxScroll;

      // Subtle depth parallax on the map layer as user scrolls
      if (mapLayerRef.current) {
        const py = -(scrollNorm * 28);
        mapLayerRef.current.style.transform = `translate3d(0, ${py.toFixed(2)}px, 0) scale(1.04)`;
      }

      // Update each single glowing LED dot along its exact wire geometry
      for (let i = 0; i < WIRE_TRACKS.length; i++) {
        const track = WIRE_TRACKS[i];
        const pathEl = pathRefs.current[i];
        const dotEl = dotGroupRefs.current[i];
        const totalLen = lengths[i] || pathEl?.getTotalLength() || 0;

        if (!pathEl || !dotEl || totalLen <= 0) continue;

        // Combine gentle autonomous drift + responsive scroll progress (1.6 full trips over page scroll)
        const raw =
          (track.offset + driftPhase * track.speed + scrollNorm * 1.6) % 1;
        const t = track.reverse ? 1 - raw : raw;

        const pt = pathEl.getPointAtLength(t * totalLen);

        // Smooth fade-in at start tip and fade-out at end tip
        let opacity = 1;
        if (raw < 0.08) opacity = raw / 0.08;
        else if (raw > 0.88) opacity = (1 - raw) / 0.12;

        dotEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
        dotEl.setAttribute('opacity', Math.max(0, Math.min(1, opacity)).toFixed(2));
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040406]"
    >
      {/* Parallax World Map + Wires Layer */}
      <div
        ref={mapLayerRef}
        className="absolute inset-0 will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.04)' }}
      >
        {/* 1. Dotted World Map */}
        <img
          src="/brand/world-map-pcb.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-[0.58] mix-blend-screen select-none"
        />

        {/* 2. Subtle Matte Veil on the Map Only */}
        <div className="absolute inset-0 bg-[#040406]/26" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 48% at 22% 34%, rgba(4,4,6,0.48) 0%, rgba(4,4,6,0.12) 60%, rgba(4,4,6,0) 100%)',
          }}
        />

        {/* 3. Calm Static Wires + Scroll-Driven Single Round Glowing LED Dots */}
        <svg
          viewBox="0 0 1440 810"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <filter id="ledDotGlow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3.4" result="halo" />
              <feMerge>
                <feMergeNode in="halo" />
                <feMergeNode in="halo" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Quiet static dark-silver circuit wires */}
          <g
            fill="none"
            stroke="rgba(255, 255, 255, 0.13)"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {WIRE_TRACKS.map((track, idx) => (
              <path
                key={`wire-${track.id}`}
                ref={(el) => {
                  pathRefs.current[idx] = el;
                }}
                d={track.d}
              />
            ))}
          </g>

          {/* Endpoint solder pads */}
          <g>
            {WIRE_TRACKS.map((track) => (
              <g key={`pads-${track.id}`}>
                <circle
                  cx={track.startNode.cx}
                  cy={track.startNode.cy}
                  r="1.9"
                  fill="#040406"
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="1"
                />
                <circle
                  cx={track.endNode.cx}
                  cy={track.endNode.cy}
                  r="1.9"
                  fill="#040406"
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>

          {/* Single glowing LED dot per wire driven smoothly by time + scroll */}
          <g className="motion-reduce:hidden">
            {WIRE_TRACKS.map((track, idx) => {
              const palette = LED_PALETTE[track.color];
              return (
                <g
                  key={`led-${track.id}`}
                  ref={(el) => {
                    dotGroupRefs.current[idx] = el;
                  }}
                  opacity="0"
                >
                  <circle
                    r="5.5"
                    fill={palette.glow}
                    fillOpacity="0.5"
                    filter="url(#ledDotGlow)"
                  />
                  <circle r="2.6" fill={palette.core} />
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Gentle bottom edge fade */}
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, #040406 0%, rgba(4,4,6,0) 100%)',
        }}
      />
    </div>
  );
};
