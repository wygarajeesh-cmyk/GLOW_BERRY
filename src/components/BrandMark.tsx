interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Minimal botanical berry-blossom monogram emblem representing GLOW BERRY.
 */
export function BrandEmblem({ size = 'md', className = '' }: BrandEmblemProps) {
  const dims =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-8 w-8';

  return (
    <svg
      viewBox="0 0 40 40"
      className={`${dims} shrink-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate outer pastel rose ring */}
      <circle cx="20" cy="20" r="18.2" stroke="#D4A6B4" strokeWidth="1.2" fill="#F6E9ED" />
      <circle cx="20" cy="20" r="15.2" stroke="#E8CDD6" strokeWidth="0.7" />
      {/* Botanical twin leaves crowning the berry */}
      <path
        d="M20 14.5 C16.5 11.2, 12.8 11.4, 12.2 14.2 C14.6 15.8, 17.5 15.8, 20 14.5 Z"
        fill="#A4B8AC"
      />
      <path
        d="M20 14.5 C23.5 11.2, 27.2 11.4, 27.8 14.2 C25.4 15.8, 22.5 15.8, 20 14.5 Z"
        fill="#8CA697"
      />
      {/* Graceful stylized berry silhouette */}
      <path
        d="M20 14.8 C15.2 15.2, 13.4 19.6, 15.4 24.4 C16.9 27.9, 18.8 29.4, 20 29.8 C21.2 29.4, 23.1 27.9, 24.6 24.4 C26.6 19.6, 24.8 15.2, 20 14.8 Z"
        fill="#7E4B5B"
      />
      {/* Soft luminous highlight petal */}
      <path
        d="M17.3 18.4 C16.6 20.6, 17 22.7, 18.1 24.1"
        stroke="#F6E9ED"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

interface BrandWordmarkProps {
  emblemSize?: 'sm' | 'md' | 'lg';
  textClassName?: string;
}

/**
 * Highlighted two-tone GLOW BERRY serif wordmark with botanical monogram.
 */
export function BrandWordmark({
  emblemSize = 'md',
  textClassName = 'text-xl sm:text-[22px]',
}: BrandWordmarkProps) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap">
      <BrandEmblem size={emblemSize} />
      <span
        className={`font-display font-medium tracking-[0.14em] ${textClassName}`}
      >
        <span className="text-[#3B3135]">GLOW</span>{' '}
        <span className="italic font-normal text-[#7E4B5B]">BERRY</span>
      </span>
    </span>
  );
}
