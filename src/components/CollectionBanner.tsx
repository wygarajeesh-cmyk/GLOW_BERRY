import { ArrowRight } from 'lucide-react';
import { BrandEmblem } from './BrandMark';

interface CollectionBannerProps {
  onShopCollection: () => void;
}

export function CollectionBanner({ onShopCollection }: CollectionBannerProps) {
  return (
    <section
      className="border-b border-[#E2CFD6] bg-[#EFF4F1]"
      aria-labelledby="collection-banner-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <BrandEmblem size="lg" className="mb-4" />
          <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[#673B49] uppercase">
            GLOW BERRY · Signature Edit
          </p>
          <h2
            id="collection-banner-heading"
            className="font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.12] font-normal tracking-[-0.01em] text-[#3B3135]"
          >
            Discover Your Everyday Glow
          </h2>
          <p className="mt-5 max-w-lg text-[15.5px] leading-[1.65] text-[#594B51]">
            Build a serene, minimal ritual with our full collection of hydrating serums, luminous oils, soft lip color, and comforting body care.
          </p>

          <button
            type="button"
            onClick={onShopCollection}
            className="mt-9 inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-sm bg-[#3B3135] px-8 py-3 text-sm font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#7E4B5B]"
          >
            Shop Collection
            <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
