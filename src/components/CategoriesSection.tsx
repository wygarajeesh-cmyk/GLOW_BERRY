import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORIES,
  getCategoryCount,
  type CategoryName,
} from '../data/catalog';
import { ProductMedia } from './StudioPlate';

interface CategoriesSectionProps {
  onSelectCategory: (category: CategoryName) => void;
  isPage?: boolean;
}

export function CategoriesSection({
  onSelectCategory,
  isPage = false,
}: CategoriesSectionProps) {
  return (
    <section
      className={`${isPage ? 'bg-[#FCF7F8]' : 'border-b border-[#E8D8DE] bg-[#FFFFFF]'}`}
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div
          className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-end ${
            isPage ? 'mb-14 border-b border-[#E8D8DE] pb-10' : 'mb-12'
          }`}
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              Collections
            </p>
            {isPage ? (
              <h1
                id="collections-heading"
                className="font-display text-4xl font-normal tracking-[-0.015em] text-[#3B3135] sm:text-5xl"
              >
                Curated by Ritual
              </h1>
            ) : (
              <h2
                id="collections-heading"
                className="font-display text-3xl font-normal tracking-[-0.01em] text-[#3B3135] sm:text-4xl"
              >
                Curated by Ritual
              </h2>
            )}
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#66585E]">
            Explore calm, considered essentials across skincare, soft color, nourishing body care, and everyday staples.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 gap-8 ${
            isPage ? 'sm:grid-cols-2 lg:gap-10' : 'sm:grid-cols-2 lg:grid-cols-4 lg:gap-7'
          }`}
        >
          {CATEGORIES.map((category) => {
            const count = getCategoryCount(category.id);
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group flex flex-col text-left focus-visible:outline-offset-4"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-sm bg-[#F6E9ED] ${
                    isPage ? 'aspect-[4/3]' : 'aspect-[4/3]'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <ProductMedia
                      src={category.image}
                      alt={category.imageAlt}
                      plateType={category.plateType}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#E8D8DE] pb-5 transition-colors duration-200 group-hover:border-[#9E6476]">
                  <div>
                    <p className="text-xs text-[#796A70] tabular-nums">
                      {count} {count === 1 ? 'product' : 'products'}
                    </p>
                    <h3
                      className={`font-display mt-1 font-normal text-[#3B3135] transition-colors group-hover:text-[#7E4B5B] ${
                        isPage ? 'text-2xl sm:text-3xl' : 'text-xl'
                      }`}
                    >
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#796A70]">
                      {category.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-2 h-5 w-5 shrink-0 text-[#7E4B5B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
