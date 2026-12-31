import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { type CategoryName } from '../data/catalog';
import { JOURNAL_ARTICLES, type JournalArticle } from '../data/reviews';
import { ProductMedia } from './StudioPlate';

interface JournalSectionProps {
  onExploreCategory: (category: CategoryName) => void;
}

export function JournalSection({ onExploreCategory }: JournalSectionProps) {
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);

  return (
    <section className="bg-[#FCF7F8]" aria-labelledby="journal-heading">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div className="border-b border-[#E8D8DE] pb-10">
          <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
            Beauty Journal
          </p>
          <h1
            id="journal-heading"
            className="font-display text-4xl font-normal tracking-[-0.015em] text-[#3B3135] sm:text-5xl"
          >
            Notes on Simple Care
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#66585E]">
            Short guides to layering formulas, softening dry skin, and building an effortless daily routine.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {JOURNAL_ARTICLES.map((article) => (
            <article key={article.id} className="group flex h-full flex-col">
              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F2E2E8] text-left"
              >
                <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProductMedia
                    src={article.image}
                    alt={article.imageAlt}
                    plateType="bodycare"
                  />
                </div>
              </button>

              <div className="mt-5 flex flex-1 flex-col border-b border-[#E8D8DE] pb-6">
                <div className="flex items-center gap-2 text-xs text-[#796A70]">
                  <span className="uppercase tracking-[0.08em] text-[#7E4B5B]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <h2 className="font-display mt-2.5 text-2xl leading-snug font-normal text-[#3B3135] transition-colors group-hover:text-[#7E4B5B]">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="text-left"
                  >
                    {article.title}
                  </button>
                </h2>

                <p className="mt-3 text-sm leading-[1.65] text-[#66585E]">
                  {article.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-medium tracking-[0.08em] text-[#3B3135] uppercase transition-colors hover:text-[#7E4B5B]"
                >
                  Read Story
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journal-modal-title"
        >
          <div
            className="fixed inset-0 bg-[#3B3135]/50 backdrop-blur-[2px]"
            onClick={() => setActiveArticle(null)}
            aria-hidden="true"
          />

          <div className="gb-scroll relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-sm bg-[#FCF7F8] p-6 shadow-2xl sm:p-10">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E8D8DE] bg-[#FFFFFF] text-[#3B3135] transition-colors hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-xs text-[#796A70]">
              <span className="uppercase tracking-[0.1em] text-[#7E4B5B]">
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h2
              id="journal-modal-title"
              className="font-display mt-3 pr-10 text-3xl leading-tight font-normal text-[#3B3135]"
            >
              {activeArticle.title}
            </h2>

            <div className="mt-6 space-y-4 border-t border-[#E8D8DE] pt-6 text-[15px] leading-[1.75] text-[#66585E]">
              {activeArticle.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E8D8DE] pt-6">
              <button
                type="button"
                onClick={() => {
                  const target = activeArticle.recommendedCategory;
                  setActiveArticle(null);
                  onExploreCategory(target);
                }}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#7E4B5B] px-6 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#673B49]"
              >
                Shop {activeArticle.recommendedCategory}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2CFD6] bg-transparent px-5 text-xs font-medium tracking-[0.06em] text-[#66585E] uppercase transition-colors hover:text-[#3B3135]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
