import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGE, type PageRoute } from '../data/catalog';
import { ProductMedia } from './StudioPlate';

const BRAND_PILLARS = [
  {
    number: '01.',
    title: 'Thoughtful Formulas',
    detail: 'Balanced botanical blends created to nourish quietly without harshness.',
  },
  {
    number: '02.',
    title: 'Everyday Simplicity',
    detail: 'Streamlined staples designed to pair naturally into morning and night routines.',
  },
  {
    number: '03.',
    title: 'Kind to Skin',
    detail: 'Light textures and comforting ingredients selected for daily wear.',
  },
];

interface AboutSectionProps {
  isPage?: boolean;
  onNavigate?: (page: PageRoute) => void;
  onOpenContact?: () => void;
}

export function AboutSection({
  isPage = false,
  onNavigate,
  onOpenContact,
}: AboutSectionProps) {
  return (
    <section
      className={`${isPage ? 'bg-[#FCF7F8]' : 'border-b border-[#E8D8DE] bg-[#FFFFFF]'}`}
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Editorial sanctuary photograph */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F6E9ED] lg:h-full lg:min-h-[440px]">
              <ProductMedia
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                plateType="bodycare"
              />
            </div>
          </div>

          {/* Story copy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              About Us
            </p>
            {isPage ? (
              <h1
                id="about-heading"
                className="font-display text-4xl font-normal tracking-[-0.015em] text-[#3B3135] sm:text-5xl"
              >
                Beauty, Simply.
              </h1>
            ) : (
              <h2
                id="about-heading"
                className="font-display text-3xl font-normal tracking-[-0.01em] text-[#3B3135] sm:text-5xl"
              >
                Beauty, Simply.
              </h2>
            )}
            <p className="mt-6 max-w-lg text-[16px] leading-[1.7] text-[#66585E]">
              GLOW BERRY is a beauty destination inspired by simplicity, self-care and everyday confidence. We believe beauty should feel effortless, enjoyable and personal.
            </p>

            <dl className="mt-10 divide-y divide-[#E8D8DE] border-t border-b border-[#E8D8DE]">
              {BRAND_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="grid grid-cols-[2.25rem_1fr] items-baseline gap-3 py-4"
                >
                  <dt className="font-display text-sm text-[#7E4B5B] tabular-nums">
                    {pillar.number}
                  </dt>
                  <dd>
                    <p className="text-sm font-medium text-[#3B3135]">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#796A70]">
                      {pillar.detail}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>

            {isPage && (onNavigate || onOpenContact) && (
              <div className="mt-9 flex flex-wrap items-center gap-6">
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('shop')}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#3B3135] px-7 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
                  >
                    Shop Collection
                    <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                )}
                {onOpenContact && (
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="border-b border-[#D6BDC6] pb-0.5 text-sm font-medium text-[#3B3135] transition-colors hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
                  >
                    Contact Client Care
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
