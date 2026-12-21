import React from 'react';

interface EnergyLine {
  id: string;
  d: string;
  durationSec: number;
  delaySec: number;
  reverse?: boolean;
}

/**
 * Matte, restrained world-map + PCB background.
 * Keeps living tip-to-tip LED energy packets flowing quietly so foreground
 * white typography and glass cards always dominate attention effortlessly.
 */
const ENERGY_LINES: EnergyLine[] = [
  {
    id: 'map-us-uk',
    d: 'M 524 287 H 604 L 664 236 H 730',
    durationSec: 5.8,
    delaySec: 0.0,
  },
  {
    id: 'map-eu-asia-upper',
    d: 'M 818 262 L 870 214 H 1044 L 1084 248 H 1126',
    durationSec: 7.2,
    delaySec: 1.5,
  },
  {
    id: 'map-eu-eastasia',
    d: 'M 885 248 H 952 L 998 294 H 1106',
    durationSec: 6.4,
    delaySec: 3.1,
    reverse: true,
  },
  {
    id: 'map-siberia-edge',
    d: 'M 1077 187 L 1148 126 H 1435',
    durationSec: 7.6,
    delaySec: 0.8,
  },
  {
    id: 'map-africa-india',
    d: 'M 870 434 H 938 L 1000 374',
    durationSec: 5.2,
    delaySec: 2.4,
  },
  {
    id: 'route-br-eu',
    d: 'M 465 510 H 540 L 635 415 H 712 L 775 352 H 845',
    durationSec: 8.2,
    delaySec: 0.4,
  },
  {
    id: 'route-na-spine',
    d: 'M 215 215 H 345 L 408 278 H 524',
    durationSec: 7.0,
    delaySec: 2.8,
  },
  {
    id: 'route-sa-spine',
    d: 'M 418 395 L 478 455 V 555 L 520 597',
    durationSec: 6.6,
    delaySec: 4.1,
    reverse: true,
  },
  {
    id: 'route-asia-au',
    d: 'M 1030 345 H 1120 L 1190 415 V 515 L 1240 565',
    durationSec: 8.8,
    delaySec: 1.2,
  },
];

const ENERGY_NODES: Array<{ cx: number; cy: number; duration: string; delay: string }> = [
  { cx: 524, cy: 287, duration: '4.6s', delay: '0.0s' },
  { cx: 730, cy: 236, duration: '5.1s', delay: '1.1s' },
  { cx: 818, cy: 262, duration: '4.4s', delay: '1.8s' },
  { cx: 885, cy: 248, duration: '5.4s', delay: '0.5s' },
  { cx: 1106, cy: 294, duration: '5.8s', delay: '2.4s' },
  { cx: 1077, cy: 187, duration: '5.0s', delay: '1.2s' },
  { cx: 870, cy: 434, duration: '4.5s', delay: '1.9s' },
  { cx: 465, cy: 510, duration: '4.3s', delay: '0.8s' },
];

export const CircuitBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040406]"
    >
      {/* Matte softened dotted world-map base layer */}
      <img
        src="/brand/world-map-pcb.jpg"
        alt=""
        className="h-full w-full object-cover object-center opacity-[0.34] mix-blend-screen select-none"
      />

      {/* Restrained living LED pulses gliding tip-to-tip */}
      <svg
        viewBox="0 0 1440 810"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.58]"
      >
        <defs>
          <filter id="ledBeamGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {ENERGY_LINES.map((line) => (
            <path key={`def-${line.id}`} id={`pcb-path-${line.id}`} d={line.d} />
          ))}
        </defs>

        {/* Quiet hairline base tracks */}
        <g
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="0.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {ENERGY_LINES.map((line) => (
            <path key={`rail-${line.id}`} d={line.d} />
          ))}
        </g>

        {/* Subtle end-to-end white energy beam */}
        <g
          fill="none"
          stroke="rgba(255, 255, 255, 0.56)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#ledBeamGlow)"
        >
          {ENERGY_LINES.map((line) => (
            <path
              key={`beam-${line.id}`}
              d={line.d}
              pathLength={100}
              className={line.reverse ? 'pcb-travel-rev' : 'pcb-travel'}
              style={{
                animationDuration: `${line.durationSec}s`,
                animationDelay: `${line.delaySec}s`,
              }}
            />
          ))}
        </g>

        {/* Crisp muted spark dot traveling from endpoint to endpoint */}
        <g className="motion-reduce:hidden">
          {ENERGY_LINES.map((line) => (
            <circle key={`dot-${line.id}`} r="1.75" fill="rgba(255,255,255,0.88)">
              <animateMotion
                dur={`${line.durationSec}s`}
                begin={`${line.delaySec}s`}
                repeatCount="indefinite"
                keyPoints={line.reverse ? '1;0' : '0;1'}
                keyTimes="0;1"
                calcMode="linear"
              >
                <mpath href={`#pcb-path-${line.id}`} />
              </animateMotion>
              <animate
                attributeName="opacity"
                values="0;0.9;0.9;0"
                keyTimes="0;0.12;0.86;1"
                dur={`${line.durationSec}s`}
                begin={`${line.delaySec}s`}
                repeatCount="indefinite"
              />
            </circle>
          ))}
        </g>

        {/* Soft blinking junction nodes */}
        <g>
          {ENERGY_NODES.map((node, idx) => (
            <g key={`node-${idx}`}>
              <circle
                cx={node.cx}
                cy={node.cy}
                r="3.2"
                fill="rgba(255, 255, 255, 0.1)"
                className="pcb-node-ping"
                style={{
                  animationDuration: node.duration,
                  animationDelay: node.delay,
                }}
              />
              <circle
                cx={node.cx}
                cy={node.cy}
                r="1.3"
                fill="rgba(255, 255, 255, 0.55)"
              />
            </g>
          ))}
        </g>
      </svg>

      {/* Matte obsidian veil reducing background distraction globally */}
      <div className="absolute inset-0 bg-[#040406]/52 backdrop-blur-[1px]" />

      {/* Stronger readability vignette behind headline & lower scroll sections */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 60% at 24% 32%, rgba(4,4,6,0.72) 0%, rgba(4,4,6,0.22) 58%, rgba(4,4,6,0) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(4,4,6,0.36) 0%, rgba(4,4,6,0.06) 28%, rgba(4,4,6,0.56) 84%, #040406 100%)',
        }}
      />
    </div>
  );
};
