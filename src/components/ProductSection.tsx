import { useMemo, useState } from 'react';
import { ArrowRight, Check, Search, X } from 'lucide-react';
import {
  formatInr,
  PRODUCTS,
  type CategoryName,
  type Product,
} from '../data/catalog';
import { ProductMedia } from './StudioPlate';

const FILTER_OPTIONS: CategoryName[] = [
  'All',
  'Skincare',
  'Makeup',
  'Body Care',
  'Beauty Essentials',
];

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

interface ProductSectionProps {
  selectedCategory: CategoryName;
  onCategoryChange: (category: CategoryName) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onInspectProduct: (product: Product) => void;
  isPage?: boolean;
  previewLimit?: number;
  onViewAll?: () => void;
}

export function ProductSection({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onInspectProduct,
  isPage = false,
  previewLimit,
  onViewAll,
}: ProductSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const isPreview = typeof previewLimit === 'number' && !isPage;

  const filteredProducts = useMemo(() => {
    if (isPreview) {
      return PRODUCTS.slice(0, previewLimit);
    }

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matched = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.keyNotes.some((note) =>
          note.toLowerCase().includes(normalizedQuery)
        )
      );
    });

    if (sortBy === 'price-asc') {
      return [...matched].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === 'price-desc') {
      return [...matched].sort((a, b) => b.priceInr - a.priceInr);
    }
    if (sortBy === 'name-asc') {
      return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    }
    return matched;
  }, [isPreview, previewLimit, selectedCategory, searchQuery, sortBy]);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  };

  const resetFilters = () => {
    onCategoryChange('All');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <section
      className={`${isPage ? 'bg-[#FCF7F8]' : 'border-b border-[#E8D8DE] bg-[#FFFFFF]'}`}
      aria-labelledby="shop-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-10 lg:py-24">
        <div
          className={`flex flex-col justify-between gap-6 lg:flex-row lg:items-end ${
            isPage ? 'border-b border-[#E8D8DE] pb-10' : ''
          }`}
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              {isPage ? 'Shop All' : 'Signature Edit'}
            </p>
            {isPage ? (
              <h1
                id="shop-heading"
                className="font-display text-4xl font-normal tracking-[-0.015em] text-[#3B3135] sm:text-5xl"
              >
                Everyday Essentials
              </h1>
            ) : (
              <h2
                id="shop-heading"
                className="font-display text-3xl font-normal tracking-[-0.01em] text-[#3B3135] sm:text-4xl"
              >
                Featured Favorites
              </h2>
            )}
            {isPage && (
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#66585E]">
                Browse our complete collection of 16 skincare, makeup, body care, and everyday beauty staples priced in Indian Rupees (₹).
              </p>
            )}
          </div>

          {isPreview && onViewAll ? (
            <button
              type="button"
              onClick={onViewAll}
              className="group inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#3B3135] transition-colors hover:text-[#7E4B5B]"
            >
              <span className="border-b border-[#D6BDC6] pb-0.5 transition-colors group-hover:border-[#7E4B5B]">
                View All {PRODUCTS.length} Products
              </span>
              <ArrowRight
                className="h-4 w-4 stroke-[1.75] transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            /* Real-time product search */
            <div className="relative w-full lg:w-80">
              <label htmlFor="product-search" className="sr-only">
                Search GLOW BERRY products
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#796A70]"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search serums, blush, scrub..."
                className="h-11 w-full rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] pr-10 pl-10 text-sm text-[#3B3135] placeholder:text-[#8C7B82] transition-colors focus:border-[#7E4B5B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-sm text-[#796A70] transition-colors hover:text-[#3B3135]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Filter & sort bar (Shop page) */}
        {!isPreview && (
          <div className="mt-8 flex flex-col justify-between gap-4 border-b border-[#E8D8DE] pb-4 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(category)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-sm px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#3B3135] text-[#FFFFFF]'
                        : 'bg-transparent text-[#66585E] hover:bg-[#F6E9ED] hover:text-[#3B3135]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
              <p className="shrink-0 text-xs text-[#796A70] tabular-nums">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="product-sort"
                  className="text-xs whitespace-nowrap text-[#796A70]"
                >
                  Sort by
                </label>
                <select
                  id="product-sort"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as SortOption)}
                  className="h-9 rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] px-2.5 text-xs font-medium text-[#3B3135] focus:border-[#7E4B5B] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-7">
            {filteredProducts.map((product) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <article
                  key={product.id}
                  className="group flex h-full flex-col transition-transform duration-200 ease-out hover:-translate-y-0.5"
                >
                  {/* 4:3 consistent media surface */}
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#F6E9ED] text-left focus-visible:outline-offset-2"
                    aria-label={`View details for ${product.name}`}
                  >
                    <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <ProductMedia
                        src={product.image}
                        alt={product.imageAlt}
                        plateType={product.plateType}
                      />
                    </div>
                  </button>

                  {/* Unboxed clean metadata */}
                  <div className="mt-4 flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#796A70]">
                      <span className="uppercase tracking-[0.08em]">
                        {product.category}
                      </span>
                      <span className="tabular-nums">{product.volume}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="mt-1.5 text-left"
                    >
                      <h3 className="font-display text-[19px] leading-snug font-normal text-[#3B3135] transition-colors group-hover:text-[#7E4B5B]">
                        {product.name}
                      </h3>
                    </button>

                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.55] text-[#66585E]">
                      {product.description}
                    </p>

                    {/* Aligned bottom baseline row */}
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E8D8DE] pt-4">
                      <span className="text-[15px] font-semibold text-[#3B3135] tabular-nums">
                        {formatInr(product.priceInr)}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors duration-150 ${
                          isAdded
                            ? 'bg-[#7E4B5B] text-[#FFFFFF]'
                            : 'border border-[#3B3135] bg-transparent text-[#3B3135] hover:bg-[#3B3135] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
                            Added
                          </>
                        ) : (
                          'Add to Cart'
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 rounded-sm border border-[#E8D8DE] bg-[#FFFFFF] px-6 py-16 text-center">
            <h3 className="font-display text-2xl font-normal text-[#3B3135]">
              No matching essentials found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#66585E]">
              Try searching for another product name, ingredient, or reset your filters to view the full collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#3B3135] px-6 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
