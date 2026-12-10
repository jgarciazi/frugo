import { useId } from 'react';

const WEDGES = Array.from({ length: 10 }, (_, i) => i * 36);

function Citrus({ accent, wash, pulp }) {
  return (
    <>
      <circle cx="100" cy="100" r="96" fill={wash} />
      <circle cx="100" cy="100" r="86" fill={pulp} />
      {WEDGES.map((angle) => (
        <path
          key={angle}
          d="M100 100 L100 26 A74 74 0 0 1 143.5 41.7 Z"
          fill={accent}
          stroke={pulp}
          strokeWidth="3.4"
          transform={`rotate(${angle} 100 100)`}
          opacity="0.92"
        />
      ))}
      <circle cx="100" cy="100" r="8" fill={wash} />
      <circle cx="100" cy="100" r="3" fill={accent} opacity="0.5" />
      <ellipse cx="76" cy="62" rx="34" ry="20" fill="#FFFFFF" opacity="0.18" transform="rotate(-28 76 62)" />
    </>
  );
}

function Berry({ accent, wash }) {
  const berries = [
    [72, 74, 26],
    [104, 62, 21],
    [128, 92, 24],
    [92, 104, 27],
    [58, 106, 19],
    [110, 132, 22],
    [78, 138, 18],
    [132, 122, 15],
    [46, 84, 13],
  ];
  return (
    <>
      <circle cx="100" cy="100" r="96" fill={wash} />
      {berries.map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r} fill={accent} opacity="0.95" />
          <circle cx={cx - r * 0.28} cy={cy - r * 0.3} r={r * 0.26} fill="#FFFFFF" opacity="0.34" />
          <circle cx={cx + r * 0.2} cy={cy + r * 0.34} r={r * 0.14} fill="#141A13" opacity="0.18" />
        </g>
      ))}
      <path
        d="M104 52 q26 -26 50 -14 q-6 26 -34 30 q-10 2 -16 -4z"
        fill="#6F8B23"
        opacity="0.9"
      />
      <path d="M104 52 q-4 34 -6 52" stroke="#6F8B23" strokeWidth="2.4" fill="none" opacity="0.8" />
    </>
  );
}

function Mango({ accent, wash, pulp }) {
  return (
    <>
      <circle cx="100" cy="100" r="96" fill={wash} />
      <path
        d="M100 22c34 0 60 26 60 62 0 44-26 90-60 96-34-6-60-52-60-96 0-36 26-62 60-62z"
        fill={accent}
        opacity="0.94"
        transform="rotate(-14 100 100)"
      />
      <ellipse cx="82" cy="66" rx="30" ry="18" fill="#FFFFFF" opacity="0.22" transform="rotate(-32 82 66)" />
      <circle cx="122" cy="132" r="30" fill={pulp} />
      <ellipse cx="122" cy="132" rx="13" ry="18" fill="#C98910" opacity="0.75" />
      <circle cx="122" cy="132" r="30" fill="none" stroke={accent} strokeWidth="2.4" opacity="0.6" />
      <circle cx="60" cy="150" r="6" fill={accent} opacity="0.6" />
      <circle cx="150" cy="76" r="4" fill={accent} opacity="0.5" />
    </>
  );
}

function Apple({ accent, wash, pulp }) {
  return (
    <>
      <circle cx="100" cy="100" r="96" fill={wash} />
      <path
        d="M100 46c16-12 40-6 48 14 10 26-4 66-26 88-10 10-18 14-22 14s-12-4-22-14C56 126 42 86 52 60c8-20 32-26 48-14z"
        fill={accent}
        opacity="0.92"
      />
      <path d="M100 46c0-14 2-24 6-32" stroke="#5B3A1E" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M104 30q20-18 36-8-8 20-30 18z" fill="#4E6B18" />
      <path
        d="M100 52v58"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g>
        <circle cx="136" cy="140" r="34" fill={pulp} stroke={accent} strokeWidth="2.4" />
        <path d="M136 140 L136 112 A28 28 0 0 1 156 126 Z" fill={accent} opacity="0.75" />
        <path d="M136 140 L158 152 A28 28 0 0 1 136 168 Z" fill={accent} opacity="0.55" />
        <ellipse cx="130" cy="142" rx="3.4" ry="5" fill="#3A2A12" />
        <ellipse cx="142" cy="136" rx="3" ry="4.4" fill="#3A2A12" />
      </g>
    </>
  );
}

export default function FruitOrb({ variant = 'citrus', accent = '#FF4D00', wash = '#FFE7DC', pulp, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const grain = `grain-${uid}`;
  const light = pulp || wash;

  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={grain}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.16" />
          </feComponentTransfer>
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>

      {variant === 'citrus' && <Citrus accent={accent} wash={wash} pulp={light} />}
      {variant === 'berry' && <Berry accent={accent} wash={wash} />}
      {variant === 'mango' && <Mango accent={accent} wash={wash} pulp={light} />}
      {variant === 'apple' && <Apple accent={accent} wash={wash} pulp={light} />}

      <circle cx="100" cy="100" r="96" filter={`url(#${grain})`} opacity="0.5" fill="#141A13" />
    </svg>
  );
}
