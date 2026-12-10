import { useId } from 'react';

const BODY =
  'M46 26h28v32c0 14 4 20 10 28 6 8 10 16 10 26v166c0 12-8 20-20 20H36c-12 0-20-8-20-20V112c0-10 4-18 10-26 6-8 10-14 10-28V26z';

export default function BottleArt({ accent = '#FF4D00', name = '', className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const clip = `bottle-clip-${uid}`;
  const juice = `bottle-juice-${uid}`;
  const glass = `bottle-glass-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 120 320"
      role="img"
      aria-label={`Frugo bottle${name ? `, ${name}` : ', cold-pressed juice'}`}
    >
      <defs>
        <linearGradient id={juice} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.98" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.82" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#141A13" stopOpacity="0.08" />
        </linearGradient>
        <clipPath id={clip}>
          <path d={BODY} />
        </clipPath>
      </defs>

      <path d={BODY} fill="#F7F7F2" />
      <g clipPath={`url(#${clip})`}>
        <path
          d="M-10 108 q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v230 h-190z"
          fill={`url(#${juice})`}
        />
        <rect x="0" y="0" width="120" height="320" fill={`url(#${glass})`} />
        <rect x="26" y="96" width="5" height="196" rx="2.5" fill="#FFFFFF" opacity="0.45" />
        <rect x="88" y="112" width="3" height="170" rx="1.5" fill="#141A13" opacity="0.12" />
      </g>

      <path d={BODY} fill="none" stroke="#141A13" strokeOpacity="0.55" strokeWidth="1.4" />

      <rect x="43" y="6" width="34" height="21" rx="5" fill="#141A13" />
      <path d="M50 6v21M60 6v21M70 6v21" stroke="#F7F7F2" strokeOpacity="0.22" strokeWidth="1" />

      <g>
        <rect
          x="24"
          y="150"
          width="72"
          height="94"
          rx="3"
          fill="#F7F7F2"
          stroke="#141A13"
          strokeOpacity="0.3"
        />
        <text
          x="60"
          y="176"
          textAnchor="middle"
          fontFamily="Archivo, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="12"
          letterSpacing="1.6"
          fill="#141A13"
        >
          FRUGO
        </text>
        <line x1="34" y1="185" x2="86" y2="185" stroke="#141A13" strokeOpacity="0.35" />
        <text
          x="60"
          y="201"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="5.6"
          letterSpacing="0.8"
          fill="#141A13"
          opacity="0.7"
        >
          {name ? name.toUpperCase().slice(0, 18) : 'COLD PRESSED'}
        </text>
        <text
          x="60"
          y="222"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="5.6"
          letterSpacing="0.8"
          fill="#141A13"
          opacity="0.7"
        >
          250 ML · GLASS
        </text>
        <text
          x="60"
          y="235"
          textAnchor="middle"
          fontFamily="ui-monospace, monospace"
          fontSize="5.6"
          letterSpacing="0.8"
          fill={accent}
        >
          RETURNABLE
        </text>
      </g>
    </svg>
  );
}
