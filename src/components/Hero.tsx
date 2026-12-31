import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE, type PageRoute } from '../data/catalog';
import { BrandEmblem } from './BrandMark';
import { ProductMedia } from './StudioPlate';

interface HeroProps {
  onNavigate: (page: PageRoute) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      className="border-b border-[#E8D8DE] bg-[#FCF7F8]"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial copy column */}
          <div className="flex flex-col justify-center lg:col-span-5">
            {/* Highlighted company name & botanical brand reference */}
            <div className="mb-6 flex items-center gap-3.5 border-b border-[#E8D8DE] pb-5">
              <BrandEmblem size="md" />
              <div>
                <p className="font-display text-lg font-medium tracking-[0.16em] text-[#3B3135]">
                  GLOW{' '}
                  <span className="italic font-normal text-[#7E4B5B]">
                    BERRY
                  </span>
                </p>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#796A70] uppercase">
                  House of Botanical Radiance
                </p>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="font-display max-w-xl text-[clamp(2.65rem,4.8vw,4.25rem)] leading-[1.08] font-normal tracking-[-0.015em] text-[#3B3135]"
            >
              Your Glow.
              <br />
              Your Way.
            </h1>
            <p className="mt-6 max-w-md text-[16px] leading-[1.65] text-[#66585E]">
              Discover beauty essentials that celebrate your natural glow.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-sm bg-[#7E4B5B] px-7 py-3 text-sm font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors duration-200 hover:bg-[#673B49]"
              >
                Shop Now
                <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#3B3135] transition-colors hover:text-[#7E4B5B]"
              >
                <span className="border-b border-[#D6BDC6] pb-0.5 transition-colors group-hover:border-[#7E4B5B]">
                  Explore Collections
                </span>
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E8D8DE] pt-6 text-xs text-[#796A70]">
              <span>Cruelty Free</span>
              <span aria-hidden="true">·</span>
              <span>Gentle Botanicals</span>
              <span aria-hidden="true">·</span>
              <span>Everyday Essentials</span>
            </div>
          </div>

          {/* Right campaign photography column */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F2E2E8] lg:h-full lg:min-h-[460px]">
              <ProductMedia
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                plateType="bodycare"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
