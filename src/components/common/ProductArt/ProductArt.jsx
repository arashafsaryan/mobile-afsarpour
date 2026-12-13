import styles from './ProductArt.module.css';

/**
 * Lightweight SVG "studio" render for each product type.
 * Keeps the catalog independent of external photography while staying premium.
 */
export default function ProductArt({ type = 'phone', accent = '#d6b77a', className = '' }) {
  const id = `art-${type}-${accent.replace('#', '')}`;

  return (
    <svg
      viewBox="0 0 320 320"
      className={`${styles.art} ${className}`}
      role="presentation"
      aria-hidden="true"
      style={{ '--art-accent': accent }}
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3a3a41" />
          <stop offset="48%" stopColor="#1b1b1f" />
          <stop offset="100%" stopColor="#0d0d10" />
        </linearGradient>
        <linearGradient id={`${id}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.18" />
          <stop offset="100%" stopColor="#101014" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="238" rx="118" ry="34" fill={`url(#${id}-glow)`} opacity="0.55" />

      {type === 'phone' && (
        <g>
          <rect x="108" y="34" width="104" height="228" rx="24" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.14)" />
          <rect x="115" y="41" width="90" height="214" rx="19" fill={`url(#${id}-screen)`} />
          <rect x="132" y="48" width="16" height="4.5" rx="2.2" fill="#0a0a0c" opacity="0.85" />
          <rect x="121" y="118" width="78" height="62" rx="10" fill="rgba(10,10,12,0.45)" />
          <rect x="128" y="125" width="20" height="20" rx="6" fill="#101014" stroke="rgba(255,255,255,0.18)" />
          <rect x="153" y="125" width="20" height="20" rx="6" fill="#101014" stroke="rgba(255,255,255,0.18)" />
          <rect x="128" y="150" width="20" height="20" rx="6" fill="#101014" stroke="rgba(255,255,255,0.18)" />
          <rect x="159" y="151" width="8" height="8" rx="4" fill={accent} opacity="0.8" />
          <rect x="212" y="76" width="3.5" height="26" rx="1.8" fill="rgba(255,255,255,0.2)" />
          <path d="M118 200 L202 60" stroke={`url(#${id}-shine)`} strokeWidth="26" opacity="0.35" />
        </g>
      )}

      {type === 'charger' && (
        <g>
          <path d="M120 34 h18 v34 h-18 z M182 34 h18 v34 h-18 z" fill="#2c2c32" stroke="rgba(255,255,255,0.16)" />
          <rect x="76" y="62" width="168" height="150" rx="26" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.16)" />
          <rect x="94" y="84" width="132" height="106" rx="18" fill={`url(#${id}-screen)`} opacity="0.55" />
          <rect x="110" y="188" width="40" height="16" rx="8" fill="#0b0b0e" stroke="rgba(255,255,255,0.22)" />
          <rect x="170" y="188" width="40" height="16" rx="8" fill="#0b0b0e" stroke="rgba(255,255,255,0.22)" />
          <rect x="116" y="193" width="28" height="6" rx="3" fill={accent} opacity="0.85" />
          <rect x="176" y="193" width="28" height="6" rx="3" fill={accent} opacity="0.55" />
          <path d="M84 150 L200 74" stroke={`url(#${id}-shine)`} strokeWidth="30" opacity="0.3" />
          <text x="160" y="146" textAnchor="middle" fontSize="17" letterSpacing="3" fill={accent} opacity="0.9">GaN</text>
        </g>
      )}

      {type === 'headphones' && (
        <g>
          <rect x="82" y="96" width="156" height="126" rx="40" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.14)" />
          <rect x="94" y="108" width="132" height="102" rx="32" fill="none" stroke="rgba(255,255,255,0.08)" />
          <g>
            <ellipse cx="126" cy="158" rx="17" ry="21" fill="#17171c" stroke={accent} strokeOpacity="0.5" />
            <ellipse cx="126" cy="158" rx="8" ry="11" fill={`url(#${id}-screen)`} />
            <rect x="138" y="176" width="9" height="34" rx="4.5" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.18)" />
            <ellipse cx="194" cy="158" rx="17" ry="21" fill="#17171c" stroke={accent} strokeOpacity="0.5" />
            <ellipse cx="194" cy="158" rx="8" ry="11" fill={`url(#${id}-screen)`} />
            <rect x="173" y="176" width="9" height="34" rx="4.5" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.18)" />
          </g>
          <path d="M90 172 L206 112" stroke={`url(#${id}-shine)`} strokeWidth="22" opacity="0.25" />
        </g>
      )}

      {type === 'glass' && (
        <g transform="rotate(-8 160 150)">
          <rect x="92" y="44" width="136" height="212" rx="22" fill={accent} opacity="0.16" stroke={accent} strokeOpacity="0.55" />
          <rect x="100" y="52" width="120" height="196" rx="17" fill="none" stroke="rgba(255,255,255,0.2)" />
          <path d="M108 60 L212 196" stroke={`url(#${id}-shine)`} strokeWidth="26" opacity="0.5" />
          <circle cx="160" cy="132" r="7" fill="none" stroke={accent} strokeWidth="1.6" opacity="0.9" />
          <path d="M160 108 v-10 M160 166 v-10 M136 132 h-10 M194 132 h-10" stroke={accent} strokeWidth="1.4" opacity="0.6" />
        </g>
      )}

      {type === 'case' && (
        <g>
          <rect x="104" y="42" width="112" height="230" rx="30" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.22)" />
          <rect x="114" y="52" width="92" height="210" rx="24" fill="none" stroke="rgba(255,255,255,0.1)" />
          <rect x="120" y="58" width="80" height="80" rx="22" fill="#0c0c0f" opacity="0.75" />
          <circle cx="146" cy="84" r="13" fill="#15151a" stroke="rgba(255,255,255,0.25)" />
          <circle cx="178" cy="84" r="13" fill="#15151a" stroke="rgba(255,255,255,0.25)" />
          <circle cx="146" cy="112" r="11" fill="#15151a" stroke="rgba(255,255,255,0.2)" />
          <circle cx="160" cy="172" r="26" fill="none" stroke={accent} strokeOpacity="0.55" strokeDasharray="3 5" />
          <circle cx="160" cy="172" r="15" fill={accent} opacity="0.12" />
          <path d="M110 210 L200 62" stroke={`url(#${id}-shine)`} strokeWidth="24" opacity="0.28" />
        </g>
      )}

      {type === 'cable' && (
        <g>
          <path
            d="M108 88 C 168 88, 214 118, 214 168 C 214 214, 176 236, 132 232"
            fill="none"
            stroke={`url(#${id}-body)`}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M108 88 C 168 88, 214 118, 214 168 C 214 214, 176 236, 132 232"
            fill="none"
            stroke={accent}
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g>
            <rect x="88" y="74" width="34" height="30" rx="8" fill="#24242a" stroke="rgba(255,255,255,0.22)" transform="rotate(-8 105 89)" />
            <rect x="96" y="80" width="14" height="6" rx="3" fill={accent} opacity="0.9" transform="rotate(-8 105 89)" />
          </g>
          <g>
            <rect x="112" y="218" width="34" height="30" rx="8" fill="#24242a" stroke="rgba(255,255,255,0.22)" transform="rotate(14 129 233)" />
            <rect x="120" y="224" width="14" height="6" rx="3" fill={accent} opacity="0.9" transform="rotate(14 129 233)" />
          </g>
        </g>
      )}

      {type === 'watch' && (
        <g>
          <path d="M132 34 h56 l-8 52 h-40 z" fill="#22222a" stroke="rgba(255,255,255,0.14)" />
          <path d="M132 266 h56 l-8 -52 h-40 z" fill="#22222a" stroke="rgba(255,255,255,0.14)" />
          <rect x="102" y="82" width="116" height="136" rx="32" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.2)" />
          <rect x="114" y="94" width="92" height="112" rx="24" fill={`url(#${id}-screen)`} />
          <circle cx="160" cy="150" r="30" fill="none" stroke={accent} strokeOpacity="0.7" strokeWidth="2" />
          <path d="M160 150 v-16 M160 150 l12 8" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="222" y="122" width="5" height="16" rx="2.5" fill="rgba(255,255,255,0.3)" />
        </g>
      )}

      {type === 'holder' && (
        <g>
          <rect x="150" y="140" width="20" height="120" rx="10" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.14)" />
          <ellipse cx="160" cy="262" rx="56" ry="12" fill="#191920" stroke="rgba(255,255,255,0.14)" />
          <circle cx="160" cy="112" r="52" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.18)" />
          <circle cx="160" cy="112" r="38" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="2" />
          <circle cx="160" cy="112" r="20" fill={accent} opacity="0.14" />
          <path d="M126 78 L188 132" stroke={`url(#${id}-shine)`} strokeWidth="18" opacity="0.35" />
        </g>
      )}
    </svg>
  );
}
