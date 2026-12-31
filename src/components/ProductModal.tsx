import { useEffect, useState } from 'react';
import { Check, Minus, Plus, Star, X } from 'lucide-react';
import { formatInr, type Product } from '../data/catalog';
import type { CustomerReview } from '../data/reviews';
import { ProductMedia } from './StudioPlate';

interface ProductModalProps {
  product: Product | null;
  reviews: CustomerReview[];
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onViewReviews: (productId: string) => void;
}

export function ProductModal({
  product,
  reviews,
  onClose,
  onAddToCart,
  onViewReviews,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const productReviews = reviews.filter((review) => review.productId === product.id);
  const avgRating = productReviews.length
    ? productReviews.reduce((sum, item) => sum + item.rating, 0) /
      productReviews.length
    : 0;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#3B3135]/50 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm bg-[#FCF7F8] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF]/95 text-[#3B3135] transition-colors hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Product Media */}
        <div className="aspect-[4/3] w-full bg-[#F6E9ED] md:aspect-auto md:h-full md:min-h-[440px]">
          <ProductMedia
            src={product.image}
            alt={product.imageAlt}
            plateType={product.plateType}
          />
        </div>

        {/* Product Details */}
        <div className="gb-scroll flex max-h-[75vh] flex-col justify-center overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 text-xs text-[#796A70]">
            <span className="uppercase tracking-[0.1em]">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.volume}</span>
            {product.editionNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#7E4B5B]">{product.editionNote}</span>
              </>
            )}
          </div>

          <h2
            id="product-modal-title"
            className="font-display mt-3 text-3xl font-normal text-[#3B3135]"
          >
            {product.name}
          </h2>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xl font-medium text-[#3B3135] tabular-nums">
              {formatInr(product.priceInr)}
            </p>
            {productReviews.length > 0 && (
              <button
                type="button"
                onClick={() => onViewReviews(product.id)}
                className="inline-flex items-center gap-1.5 text-xs text-[#66585E] transition-colors hover:text-[#7E4B5B]"
              >
                <Star className="h-3.5 w-3.5 fill-[#7E4B5B] text-[#7E4B5B]" aria-hidden="true" />
                <span className="tabular-nums">
                  {avgRating.toFixed(1)} ({productReviews.length}{' '}
                  {productReviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </button>
            )}
          </div>

          <p className="mt-5 text-sm leading-[1.7] text-[#66585E]">
            {product.longDescription}
          </p>

          <div className="mt-6 border-t border-[#E8D8DE] pt-5">
            <h3 className="text-xs font-medium tracking-[0.1em] text-[#3B3135] uppercase">
              Key Botanicals
            </h3>
            <p className="mt-1.5 text-sm text-[#66585E]">
              {product.keyNotes.join(' · ')}
            </p>
          </div>

          <div className="mt-4">
            <h3 className="text-xs font-medium tracking-[0.1em] text-[#3B3135] uppercase">
              How to Use
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#66585E]">
              {product.ritual}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-11 items-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-[#3B3135] transition-colors hover:bg-[#F6E9ED]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-[2.25rem] text-center text-sm font-medium text-[#3B3135] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-[#3B3135] transition-colors hover:bg-[#F6E9ED]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-6 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                added
                  ? 'bg-[#7E4B5B] text-[#FFFFFF]'
                  : 'bg-[#3B3135] text-[#FFFFFF] hover:bg-[#7E4B5B]'
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                  Added to Bag
                </>
              ) : (
                `Add to Cart — ${formatInr(product.priceInr * quantity)}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
