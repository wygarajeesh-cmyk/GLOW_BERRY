import { useMemo, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { PRODUCTS, type PageRoute } from '../data/catalog';
import type { CustomerReview } from '../data/reviews';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: Omit<CustomerReview, 'id' | 'date'>) => void;
  isPage?: boolean;
  previewLimit?: number;
  initialProductFilter?: string;
  onNavigate?: (page: PageRoute) => void;
}

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  return (
    <div
      className="inline-flex items-center gap-0.5 text-[#7E4B5B]"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${iconClass} ${
            star <= rating
              ? 'fill-[#7E4B5B] text-[#7E4B5B]'
              : 'fill-transparent text-[#DEC8CF]'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection({
  reviews,
  onAddReview,
  isPage = false,
  previewLimit,
  initialProductFilter = 'all',
  onNavigate,
}: ReviewsSectionProps) {
  const [productFilter, setProductFilter] = useState<string>(initialProductFilter);
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [showForm, setShowForm] = useState(false);

  // Write-a-review form state
  const [formProductId, setFormProductId] = useState(PRODUCTS[0].id);
  const [formRating, setFormRating] = useState(5);
  const [formAuthor, setFormAuthor] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formBody, setFormBody] = useState('');
  const [formError, setFormError] = useState('');
  const [formSaved, setFormSaved] = useState(false);

  const isPreview = typeof previewLimit === 'number' && !isPage;

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const distribution = useMemo(() => {
    return [5, 4, 3, 2, 1].map((stars) => {
      const count = reviews.filter((review) => review.rating === stars).length;
      const percent = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
      return { stars, count, percent };
    });
  }, [reviews]);

  const visibleReviews = useMemo(() => {
    if (isPreview) return reviews.slice(0, previewLimit);
    return reviews.filter((review) => {
      const matchesProduct =
        productFilter === 'all' || review.productId === productFilter;
      const matchesRating = ratingFilter === 0 || review.rating === ratingFilter;
      return matchesProduct && matchesRating;
    });
  }, [isPreview, previewLimit, reviews, productFilter, ratingFilter]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formAuthor.trim() || !formTitle.trim() || !formBody.trim()) {
      setFormError('Please enter your name, a short headline, and your review.');
      return;
    }
    const product = PRODUCTS.find((item) => item.id === formProductId) ?? PRODUCTS[0];
    onAddReview({
      productId: product.id,
      productName: product.name,
      author: formAuthor.trim(),
      location: formLocation.trim() || 'India',
      rating: formRating,
      title: formTitle.trim(),
      body: formBody.trim(),
    });
    setFormError('');
    setFormAuthor('');
    setFormLocation('');
    setFormTitle('');
    setFormBody('');
    setFormRating(5);
    setFormSaved(true);
    setShowForm(false);
    setProductFilter('all');
    setRatingFilter(0);
    window.setTimeout(() => setFormSaved(false), 3500);
  };

  return (
    <section
      className={`${
        isPage ? 'bg-[#FCF7F8]' : 'border-b border-[#E8D8DE] bg-[#F6E9ED]/55'
      }`}
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        {/* Section or Page Header */}
        <div
          className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${
            isPage ? 'border-b border-[#E8D8DE] pb-10' : ''
          }`}
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              Customer Stories
            </p>
            {isPage ? (
              <h1
                id="reviews-heading"
                className="font-display text-4xl font-normal tracking-[-0.015em] text-[#3B3135] sm:text-5xl"
              >
                Reviews &amp; Rituals
              </h1>
            ) : (
              <h2
                id="reviews-heading"
                className="font-display text-3xl font-normal tracking-[-0.01em] text-[#3B3135] sm:text-4xl"
              >
                Loved Every Day
              </h2>
            )}
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#66585E]">
              Thoughtful impressions from guests sharing how GLOW BERRY fits into their daily routines.
            </p>
          </div>

          {isPreview && onNavigate ? (
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#3B3135] transition-colors hover:text-[#7E4B5B]"
            >
              <span className="border-b border-[#D6BDC6] pb-0.5 transition-colors group-hover:border-[#7E4B5B]">
                Read All {reviews.length} Reviews
              </span>
              <ArrowRight
                className="h-4 w-4 stroke-[1.75] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                setFormSaved(false);
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm bg-[#7E4B5B] px-6 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#673B49]"
            >
              {showForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          )}
        </div>

        {/* Full page rating overview + bars */}
        {isPage && (
          <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[#E8D8DE] pb-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl font-normal text-[#3B3135] tabular-nums">
                  {averageRating.toFixed(1)}
                </span>
                <span className="text-sm text-[#66585E]">out of 5</span>
              </div>
              <div className="mt-2">
                <StarRow rating={Math.round(averageRating)} size="md" />
              </div>
              <p className="mt-2 text-xs text-[#796A70] tabular-nums">
                Based on {reviews.length} customer {reviews.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>

            <div className="space-y-2 md:col-span-8">
              {distribution.map((row) => (
                <button
                  key={row.stars}
                  type="button"
                  onClick={() =>
                    setRatingFilter((current) =>
                      current === row.stars ? 0 : row.stars
                    )
                  }
                  className="grid w-full grid-cols-[3.5rem_1fr_3rem] items-center gap-3 text-left text-xs text-[#66585E] transition-colors hover:text-[#3B3135]"
                >
                  <span className="tabular-nums">{row.stars} stars</span>
                  <span className="h-2 w-full overflow-hidden rounded-full bg-[#EBDCE1]">
                    <span
                      className="block h-full rounded-full bg-[#7E4B5B] transition-all duration-300"
                      style={{ width: `${row.percent}%` }}
                    />
                  </span>
                  <span className="text-right tabular-nums">{row.count}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation notice after local review save */}
        {formSaved && (
          <div className="mt-6 rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] px-4 py-3 text-sm text-[#3B3135]">
            Thank you — your review has been added and saved in this browser preview.
          </div>
        )}

        {/* Interactive Write a Review Form */}
        {isPage && showForm && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-sm border border-[#E8D8DE] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <h2 className="font-display text-2xl font-normal text-[#3B3135]">
              Share Your Experience
            </h2>
            <p className="mt-1 text-xs text-[#796A70]">
              Reviews are stored locally in your browser on this static storefront preview.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="review-product"
                  className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase"
                >
                  Product
                </label>
                <select
                  id="review-product"
                  value={formProductId}
                  onChange={(event) => setFormProductId(event.target.value)}
                  className="h-11 w-full rounded-sm border border-[#E2CFD6] bg-[#FCF7F8] px-3 text-sm text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
                >
                  {PRODUCTS.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase">
                  Rating
                </span>
                <div className="flex h-11 items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormRating(star)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#E8D8DE] bg-[#FCF7F8] transition-colors hover:border-[#7E4B5B]"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= formRating
                            ? 'fill-[#7E4B5B] text-[#7E4B5B]'
                            : 'fill-transparent text-[#CCAEB8]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-author"
                  className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase"
                >
                  Your Name
                </label>
                <input
                  id="review-author"
                  type="text"
                  value={formAuthor}
                  onChange={(event) => setFormAuthor(event.target.value)}
                  placeholder="e.g. Meera Nair"
                  className="h-11 w-full rounded-sm border border-[#E2CFD6] bg-[#FCF7F8] px-3.5 text-sm text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="review-location"
                  className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase"
                >
                  City (Optional)
                </label>
                <input
                  id="review-location"
                  type="text"
                  value={formLocation}
                  onChange={(event) => setFormLocation(event.target.value)}
                  placeholder="e.g. Mumbai"
                  className="h-11 w-full rounded-sm border border-[#E2CFD6] bg-[#FCF7F8] px-3.5 text-sm text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="review-title"
                className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase"
              >
                Headline
              </label>
              <input
                id="review-title"
                type="text"
                value={formTitle}
                onChange={(event) => setFormTitle(event.target.value)}
                placeholder="Summarize your impression in a few words"
                className="h-11 w-full rounded-sm border border-[#E2CFD6] bg-[#FCF7F8] px-3.5 text-sm text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="review-body"
                className="mb-1.5 block text-xs font-medium tracking-[0.06em] text-[#3B3135] uppercase"
              >
                Your Review
              </label>
              <textarea
                id="review-body"
                rows={4}
                value={formBody}
                onChange={(event) => setFormBody(event.target.value)}
                placeholder="How does this fit into your daily routine?"
                className="w-full rounded-sm border border-[#E2CFD6] bg-[#FCF7F8] px-3.5 py-2.5 text-sm text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
              />
            </div>

            {formError && (
              <p className="mt-3 text-sm text-[#9B3D54]" role="alert">
                {formError}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#3B3135] px-7 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
              >
                Post Review
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-sm border border-[#E2CFD6] bg-transparent px-5 text-xs font-medium tracking-[0.06em] text-[#66585E] uppercase transition-colors hover:text-[#3B3135]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Filters on full Reviews page */}
        {isPage && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <label htmlFor="review-filter-product" className="text-xs text-[#66585E]">
                Product
              </label>
              <select
                id="review-filter-product"
                value={productFilter}
                onChange={(event) => setProductFilter(event.target.value)}
                className="h-9 rounded-sm border border-[#E2CFD6] bg-[#FFFFFF] px-3 text-xs font-medium text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
              >
                <option value="all">All Products</option>
                {PRODUCTS.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name}
                  </option>
                ))}
              </select>

              {(ratingFilter > 0 || productFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setRatingFilter(0);
                    setProductFilter('all');
                  }}
                  className="text-xs font-medium text-[#7E4B5B] underline underline-offset-4 hover:text-[#3B3135]"
                >
                  Clear filters
                </button>
              )}
            </div>

            <p className="text-xs text-[#796A70] tabular-nums">
              Showing {visibleReviews.length}{' '}
              {visibleReviews.length === 1 ? 'review' : 'reviews'}
            </p>
          </div>
        )}

        {/* Review Cards Grid */}
        {visibleReviews.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="flex h-full flex-col rounded-sm border border-[#E8D8DE] bg-[#FFFFFF] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <StarRow rating={review.rating} />
                  <span className="text-xs text-[#796A70]">{review.date}</span>
                </div>

                <h3 className="font-display mt-4 text-xl leading-snug font-normal text-[#3B3135]">
                  {review.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.65] text-[#66585E]">
                  “{review.body}”
                </p>

                <div className="mt-6 border-t border-[#F2E2E8] pt-4 text-xs">
                  <p className="font-medium text-[#3B3135]">
                    {review.author}{' '}
                    <span className="font-normal text-[#796A70]">
                      · {review.location}
                    </span>
                  </p>
                  <p className="mt-1 text-[#7E4B5B]">{review.productName}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-sm border border-[#E8D8DE] bg-[#FFFFFF] px-6 py-14 text-center">
            <p className="font-display text-2xl text-[#3B3135]">
              No reviews match those filters
            </p>
            <p className="mt-2 text-sm text-[#66585E]">
              Try selecting another product or star rating, or share the first impression.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
