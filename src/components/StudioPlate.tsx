import { useState } from 'react';
import type { PlateType } from '../data/catalog';

interface StudioPlateProps {
  plateType: PlateType;
  label?: string;
}

/**
 * Minimalist apothecary studio plates used for secondary product slots
 * beyond the image-generation cap and as graceful media fallbacks.
 */
export function StudioPlate({ plateType, label }: StudioPlateProps) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#F6E9ED]"
      aria-label={label}
    >
      {/* Soft architectural sunlight sweep */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FCF7F8] via-[#F6E9ED] to-[#EFF4F1]/65" />
      {/* Travertine pedestal plane */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[23%] border-t border-[#E8D8DE] bg-[#F0E6E9]" />

      <svg
        viewBox="0 0 400 300"
        className="relative z-10 h-full w-full max-w-[360px]"
        role="img"
        aria-hidden="true"
      >
        {/* Subtle elongated diagonal shadow on stone */}
        <defs>
          <linearGradient id={`gb-glass-${plateType}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F9EFF2" />
            <stop offset="100%" stopColor="#F0E6E9" />
          </linearGradient>
          <linearGradient id={`gb-cap-${plateType}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#EFE2E6" />
            <stop offset="50%" stopColor="#D6BDC6" />
            <stop offset="100%" stopColor="#B99BA6" />
          </linearGradient>
          <linearGradient id={`gb-rose-${plateType}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4DDE4" />
            <stop offset="100%" stopColor="#B67C8D" />
          </linearGradient>
        </defs>

        {plateType === 'lotion' && (
          <g>
            <ellipse cx="222" cy="240" rx="58" ry="8" fill="#D6BDC6" opacity="0.55" />
            {/* Pump neck and nozzle */}
            <rect x="191" y="56" width="18" height="24" rx="2" fill="#D5C7BA" />
            <rect x="184" y="76" width="32" height="16" rx="3" fill={`url(#gb-cap-${plateType})`} />
            <path d="M188 56 H226 C230 56 232 59 232 62 H198 V66 H188 Z" fill="#EFE7DF" stroke="#D6BDC6" strokeWidth="1" />
            {/* Bottle body */}
            <rect
              x="162"
              y="92"
              width="76"
              height="148"
              rx="18"
              fill={`url(#gb-glass-${plateType})`}
              stroke="#E2CFD6"
              strokeWidth="1.2"
            />
            {/* Minimal embossed paper label */}
            <rect x="172" y="132" width="56" height="66" rx="2" fill="#FFFFFF" opacity="0.88" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="156" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9.5" letterSpacing="1.6" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="168" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" letterSpacing="2" fill="#7E4B5B">
              BERRY
            </text>
            <line x1="186" y1="176" x2="214" y2="176" stroke="#E2CFD6" strokeWidth="0.8" />
            <text x="200" y="187" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="6" letterSpacing="1" fill="#796A70">
              BODY LOTION
            </text>
          </g>
        )}

        {plateType === 'cleanser' && (
          <g>
            <ellipse cx="220" cy="240" rx="52" ry="8" fill="#D6BDC6" opacity="0.55" />
            {/* Minimalist rounded cap */}
            <rect x="180" y="64" width="40" height="28" rx="4" fill="#F6E9ED" stroke="#DEC8CF" strokeWidth="1" />
            <rect x="174" y="88" width="52" height="10" rx="2" fill={`url(#gb-cap-${plateType})`} />
            {/* Frosted translucent gel bottle */}
            <rect
              x="164"
              y="98"
              width="72"
              height="142"
              rx="14"
              fill={`url(#gb-rose-${plateType})`}
              opacity="0.38"
              stroke="#D8CAC0"
              strokeWidth="1.2"
            />
            <rect
              x="164"
              y="98"
              width="72"
              height="142"
              rx="14"
              fill={`url(#gb-glass-${plateType})`}
              opacity="0.72"
            />
            <rect x="174" y="138" width="52" height="62" rx="2" fill="#FFFFFF" opacity="0.92" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="160" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9.5" letterSpacing="1.6" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="172" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" letterSpacing="2" fill="#7E4B5B">
              BERRY
            </text>
            <line x1="186" y1="180" x2="214" y2="180" stroke="#E2CFD6" strokeWidth="0.8" />
            <text x="200" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.8" letterSpacing="1" fill="#796A70">
              FACE WASH
            </text>
          </g>
        )}

        {plateType === 'sunscreen' && (
          <g>
            <ellipse cx="222" cy="240" rx="50" ry="7.5" fill="#D6BDC6" opacity="0.55" />
            {/* Tapered matte skincare tube */}
            <path
              d="M164 62 H236 L224 206 H176 Z"
              fill={`url(#gb-glass-${plateType})`}
              stroke="#E2CFD6"
              strokeWidth="1.2"
            />
            {/* Crimped top seal */}
            <rect x="164" y="56" width="72" height="8" rx="1.5" fill="#F0E6E9" stroke="#DEC8CF" strokeWidth="0.9" />
            <line x1="172" y1="60" x2="228" y2="60" stroke="#D6BDC6" strokeWidth="0.7" />
            {/* Warm berry-rose accent band */}
            <rect x="171" y="140" width="58" height="3" fill="#9E6476" opacity="0.75" />
            {/* Cylindrical matte cap at base */}
            <rect x="180" y="206" width="40" height="34" rx="3" fill={`url(#gb-cap-${plateType})`} />
            <text x="200" y="106" textAnchor="middle" fontFamily="Georgia, serif" fontSize="10" letterSpacing="1.6" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="119" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.2" letterSpacing="2" fill="#7E4B5B">
              BERRY
            </text>
            <text x="200" y="160" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7" letterSpacing="1.2" fill="#594B51">
              SPF 50
            </text>
            <text x="200" y="172" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" letterSpacing="1" fill="#796A70">
              DAILY SHIELD
            </text>
          </g>
        )}

        {plateType === 'butter' && (
          <g>
            <ellipse cx="218" cy="240" rx="84" ry="9" fill="#D6BDC6" opacity="0.55" />
            {/* Wide ceramic body butter jar */}
            <rect
              x="130"
              y="148"
              width="140"
              height="92"
              rx="18"
              fill={`url(#gb-glass-${plateType})`}
              stroke="#E2CFD6"
              strokeWidth="1.2"
            />
            {/* Soft blush inner tint glow */}
            <rect x="136" y="160" width="128" height="68" rx="12" fill="#EFF4F1" opacity="0.34" />
            {/* Matte champagne lid */}
            <rect
              x="128"
              y="124"
              width="144"
              height="30"
              rx="8"
              fill={`url(#gb-cap-${plateType})`}
              stroke="#AF8F9B"
              strokeWidth="0.9"
            />
            {/* Editorial label */}
            <rect x="158" y="172" width="84" height="44" rx="2" fill="#FFFFFF" opacity="0.9" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="191" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9.5" letterSpacing="1.8" fill="#3B3135">
              GLOW BERRY
            </text>
            <text x="200" y="205" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.8" letterSpacing="1.2" fill="#7E4B5B">
              WHIPPED BODY BUTTER
            </text>
          </g>
        )}

        {plateType === 'toner' && (
          <g>
            <ellipse cx="220" cy="240" rx="50" ry="7.5" fill="#D6BDC6" opacity="0.55" />
            {/* Slender neck and matte brass disc cap */}
            <rect x="184" y="54" width="32" height="22" rx="4" fill={`url(#gb-cap-${plateType})`} />
            <rect x="176" y="76" width="48" height="12" rx="2" fill="#EFE7DF" stroke="#DEC8CF" strokeWidth="0.9" />
            {/* Tall rosewater apothecary bottle */}
            <rect
              x="166"
              y="88"
              width="68"
              height="152"
              rx="20"
              fill={`url(#gb-rose-${plateType})`}
              opacity="0.45"
              stroke="#DEC8CF"
              strokeWidth="1.2"
            />
            <rect
              x="166"
              y="88"
              width="68"
              height="152"
              rx="20"
              fill={`url(#gb-glass-${plateType})`}
              opacity="0.42"
            />
            {/* Liquid waterline */}
            <line x1="168" y1="112" x2="232" y2="112" stroke="#E4C3CD" strokeWidth="1" opacity="0.7" />
            <rect x="176" y="138" width="48" height="62" rx="2" fill="#FFFFFF" opacity="0.92" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="160" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9.2" letterSpacing="1.6" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="172" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.8" letterSpacing="2" fill="#7E4B5B">
              BERRY
            </text>
            <line x1="186" y1="180" x2="214" y2="180" stroke="#E2CFD6" strokeWidth="0.8" />
            <text x="200" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" letterSpacing="1" fill="#796A70">
              ROSE TONER
            </text>
          </g>
        )}

        {plateType === 'blush' && (
          <g>
            <ellipse cx="206" cy="240" rx="82" ry="9" fill="#D6BDC6" opacity="0.52" />
            {/* Open luxury compact lid resting behind */}
            <ellipse cx="200" cy="116" rx="68" ry="52" fill={`url(#gb-glass-${plateType})`} stroke="#DEC8CF" strokeWidth="1.2" />
            <ellipse cx="200" cy="116" rx="56" ry="42" fill="#F6E9ED" stroke="#E5D3DA" strokeWidth="1" />
            {/* Mirror soft light reflection */}
            <path d="M168 92 L212 140 L196 146 L156 102 Z" fill="#FFFFFF" opacity="0.48" />
            {/* Compact base holding cream blush pan */}
            <ellipse cx="200" cy="204" rx="76" ry="34" fill={`url(#gb-glass-${plateType})`} stroke="#D6BDC6" strokeWidth="1.2" />
            <ellipse cx="200" cy="196" rx="58" ry="23" fill={`url(#gb-rose-${plateType})`} />
            <ellipse cx="192" cy="192" rx="34" ry="11" fill="#D9A8B7" opacity="0.48" />
            <text x="200" y="232" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7" letterSpacing="1.6" fill="#796A70">
              GLOW BERRY
            </text>
          </g>
        )}

        {plateType === 'balm' && (
          <g>
            <ellipse cx="218" cy="240" rx="44" ry="7" fill="#D6BDC6" opacity="0.55" />
            {/* Angled sheer berry balm bullet */}
            <path d="M180 100 C180 78 220 66 220 92 V132 H180 Z" fill="#9E6476" />
            <path d="M180 100 C180 86 218 76 220 92 C210 102 188 106 180 100 Z" fill="#B67C8D" opacity="0.8" />
            {/* Brushed champagne collar */}
            <rect x="176" y="132" width="48" height="24" rx="2" fill={`url(#gb-cap-${plateType})`} />
            {/* Matte ivory base tube */}
            <rect x="172" y="156" width="56" height="84" rx="6" fill={`url(#gb-glass-${plateType})`} stroke="#DEC8CF" strokeWidth="1.2" />
            <text x="200" y="198" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.2" letterSpacing="1.4" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="210" textAnchor="middle" fontFamily="Georgia, serif" fontSize="6.8" letterSpacing="1.8" fill="#7E4B5B">
              BERRY
            </text>
          </g>
        )}

        {plateType === 'highlighter' && (
          <g>
            <ellipse cx="216" cy="240" rx="48" ry="7.5" fill="#D6BDC6" opacity="0.55" />
            {/* Pipette dropper */}
            <rect x="192" y="64" width="16" height="26" rx="8" fill="#F6E9ED" stroke="#DEC8CF" strokeWidth="0.9" />
            <rect x="180" y="88" width="40" height="18" rx="3" fill={`url(#gb-cap-${plateType})`} />
            {/* Luminous pearl-champagne glass bottle */}
            <rect
              x="166"
              y="108"
              width="68"
              height="132"
              rx="18"
              fill="#F3E4E9"
              stroke="#DEC8CF"
              strokeWidth="1.2"
            />
            <rect x="174" y="118" width="18" height="112" rx="9" fill="#FFFFFF" opacity="0.45" />
            <rect x="176" y="144" width="48" height="58" rx="2" fill="#FFFFFF" opacity="0.9" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="165" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.6" letterSpacing="1.4" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="177" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.4" letterSpacing="1.8" fill="#7E4B5B">
              BERRY
            </text>
            <text x="200" y="191" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="4.8" letterSpacing="0.9" fill="#796A70">
              PEARL DROPS
            </text>
          </g>
        )}

        {plateType === 'scrub' && (
          <g>
            <ellipse cx="212" cy="240" rx="82" ry="8.5" fill="#D6BDC6" opacity="0.55" />
            {/* Wide frosted scrub jar showing blush sugar granules */}
            <rect x="132" y="138" width="136" height="102" rx="16" fill="#F5E2E8" stroke="#DEC8CF" strokeWidth="1.2" />
            <rect x="136" y="146" width="128" height="86" rx="12" fill="#E4BFC9" opacity="0.38" />
            {/* Soft matte lid */}
            <rect x="128" y="114" width="144" height="28" rx="6" fill={`url(#gb-cap-${plateType})`} stroke="#BAA792" strokeWidth="0.9" />
            {/* Label */}
            <rect x="156" y="166" width="88" height="46" rx="2" fill="#FFFFFF" opacity="0.94" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="186" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9.2" letterSpacing="1.6" fill="#3B3135">
              GLOW BERRY
            </text>
            <text x="200" y="200" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" letterSpacing="1.2" fill="#7E4B5B">
              SUGAR ROSE SCRUB
            </text>
          </g>
        )}

        {plateType === 'handcream' && (
          <g>
            <ellipse cx="218" cy="240" rx="48" ry="7.5" fill="#D6BDC6" opacity="0.55" />
            {/* Sculpted apothecary hand cream metal tube */}
            <path d="M168 68 H232 L220 212 H180 Z" fill={`url(#gb-rose-${plateType})`} opacity="0.3" stroke="#DEC8CF" strokeWidth="1.2" />
            <path d="M168 68 H232 L220 212 H180 Z" fill={`url(#gb-glass-${plateType})`} opacity="0.62" />
            <rect x="166" y="60" width="68" height="10" rx="1.5" fill="#F0E6E9" stroke="#D6BDC6" strokeWidth="0.9" />
            {/* Octagonal cream cap */}
            <polygon points="184,212 216,212 212,240 188,240" fill="#3B3135" opacity="0.88" />
            <rect x="176" y="116" width="48" height="58" rx="1.5" fill="#FFFFFF" opacity="0.92" stroke="#E8D8DE" strokeWidth="0.8" />
            <text x="200" y="138" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.2" letterSpacing="1.4" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="150" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7" letterSpacing="1.8" fill="#7E4B5B">
              BERRY
            </text>
            <text x="200" y="164" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="4.9" letterSpacing="0.8" fill="#796A70">
              HAND CREAM
            </text>
          </g>
        )}

        {plateType === 'mist' && (
          <g>
            <ellipse cx="218" cy="240" rx="48" ry="7.5" fill="#D6BDC6" opacity="0.55" />
            {/* Fine mist atomizer cap */}
            <rect x="184" y="54" width="32" height="36" rx="3" fill={`url(#gb-glass-${plateType})`} opacity="0.85" stroke="#DEC8CF" strokeWidth="1" />
            <rect x="182" y="88" width="36" height="14" rx="2" fill={`url(#gb-cap-${plateType})`} />
            {/* Internal spray stem */}
            <line x1="200" y1="102" x2="200" y2="234" stroke="#E5D3DA" strokeWidth="2.5" opacity="0.7" />
            {/* Tall frosted glass spray bottle */}
            <rect x="166" y="102" width="68" height="138" rx="14" fill={`url(#gb-glass-${plateType})`} stroke="#DEC8CF" strokeWidth="1.2" opacity="0.92" />
            <rect x="176" y="142" width="48" height="58" rx="2" fill="#FFFFFF" opacity="0.92" stroke="#E8D8DE" strokeWidth="0.9" />
            <text x="200" y="164" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.8" letterSpacing="1.4" fill="#3B3135">
              GLOW
            </text>
            <text x="200" y="176" textAnchor="middle" fontFamily="Georgia, serif" fontSize="7.4" letterSpacing="1.8" fill="#7E4B5B">
              BERRY
            </text>
            <text x="200" y="190" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.2" letterSpacing="1" fill="#796A70">
              FACE MIST
            </text>
          </g>
        )}

        {plateType === 'lipmask' && (
          <g>
            <ellipse cx="208" cy="240" rx="64" ry="8" fill="#D6BDC6" opacity="0.55" />
            {/* Petite jewel-like lip mask pot */}
            <rect x="150" y="162" width="100" height="78" rx="18" fill={`url(#gb-rose-${plateType})`} opacity="0.7" stroke="#C995A5" strokeWidth="1.2" />
            <rect x="154" y="172" width="92" height="58" rx="12" fill="#FFFFFF" opacity="0.28" />
            {/* Smooth matte cream lid */}
            <rect x="148" y="138" width="104" height="28" rx="8" fill={`url(#gb-glass-${plateType})`} stroke="#DEC8CF" strokeWidth="1" />
            <text x="200" y="198" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8.8" letterSpacing="1.6" fill="#3B3135">
              GLOW BERRY
            </text>
            <text x="200" y="212" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="5.4" letterSpacing="1.2" fill="#673B49">
              LIP MASK
            </text>
          </g>
        )}

        {(plateType === 'bodycare' ||
          plateType === 'serum' ||
          plateType === 'cream' ||
          plateType === 'oil' ||
          plateType === 'lip') && (
          <g>
            {/* Sculptural duo composition for Body Care category & fallback */}
            <ellipse cx="164" cy="240" rx="48" ry="7.5" fill="#D6BDC6" opacity="0.52" />
            <ellipse cx="256" cy="241" rx="58" ry="8" fill="#D6BDC6" opacity="0.52" />
            {/* Tall lotion vessel */}
            <rect x="148" y="70" width="14" height="20" rx="2" fill="#D5C7BA" />
            <rect x="142" y="86" width="26" height="12" rx="2" fill={`url(#gb-cap-${plateType})`} />
            <path d="M144 70 H174 C177 70 179 72 179 75 H153 V78 H144 Z" fill="#EFE7DF" stroke="#D6BDC6" strokeWidth="0.9" />
            <rect x="122" y="98" width="66" height="142" rx="16" fill={`url(#gb-glass-${plateType})`} stroke="#E2CFD6" strokeWidth="1.2" />
            <rect x="132" y="136" width="46" height="58" rx="2" fill="#FFFFFF" opacity="0.88" stroke="#E8D8DE" strokeWidth="0.8" />
            <text x="155" y="160" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" letterSpacing="1.4" fill="#3B3135">
              GLOW
            </text>
            <text x="155" y="172" textAnchor="middle" fontFamily="Georgia, serif" fontSize="6.5" letterSpacing="1.6" fill="#7E4B5B">
              BERRY
            </text>
            {/* Companion ceramic jar */}
            <rect x="200" y="174" width="104" height="66" rx="14" fill={`url(#gb-rose-${plateType})`} opacity="0.5" />
            <rect x="200" y="174" width="104" height="66" rx="14" fill={`url(#gb-glass-${plateType})`} opacity="0.72" stroke="#E2CFD6" strokeWidth="1.2" />
            <rect x="198" y="156" width="108" height="22" rx="6" fill={`url(#gb-cap-${plateType})`} />
          </g>
        )}
      </svg>
    </div>
  );
}

interface ProductMediaProps {
  src?: string;
  alt: string;
  plateType: PlateType;
  className?: string;
}

export function ProductMedia({ src, alt, plateType, className = '' }: ProductMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <StudioPlate plateType={plateType} label={alt} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
