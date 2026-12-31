import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatInr, type Product } from '../data/catalog';
import { ProductMedia } from './StudioPlate';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onExploreProducts: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onExploreProducts,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.priceInr * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop scrim */}
      <div
        className="fixed inset-0 bg-[#3B3135]/45 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FCF7F8] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E8D8DE] px-6 py-5">
          <div>
            <h2
              id="cart-drawer-title"
              className="font-display text-2xl font-normal text-[#3B3135]"
            >
              Shopping Bag
            </h2>
            <p className="mt-0.5 text-xs text-[#796A70] tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] text-[#3B3135] transition-colors hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Bag Items */}
        <div className="gb-scroll flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6E9ED] text-[#7E4B5B]">
                <ShoppingBag className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-5 text-xl font-normal text-[#3B3135]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#796A70]">
                Explore our skincare, lip tints, and body care essentials to curate your everyday routine.
              </p>
              <button
                type="button"
                onClick={onExploreProducts}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#3B3135] px-6 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8D8DE]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5 first:pt-1">
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-sm bg-[#F6E9ED]">
                    <ProductMedia
                      src={product.image}
                      alt={product.imageAlt}
                      plateType={product.plateType}
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] tracking-[0.08em] text-[#796A70] uppercase">
                          {product.category}
                        </p>
                        <h3 className="font-display mt-0.5 text-[16px] leading-snug text-[#3B3135]">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name} from bag`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm text-[#796A70] transition-colors hover:bg-[#F6E9ED] hover:text-[#3B3135]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity stepper */}
                      <div className="inline-flex items-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#3B3135] transition-colors hover:bg-[#F6E9ED]"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-medium text-[#3B3135] tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#3B3135] transition-colors hover:bg-[#F6E9ED]"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#3B3135] tabular-nums">
                        {formatInr(product.priceInr * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary & Honest Static Notice */}
        {items.length > 0 && (
          <div className="border-t border-[#E8D8DE] bg-[#FFFFFF] px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#66585E]">Subtotal</span>
              <span className="font-display text-2xl font-normal text-[#3B3135] tabular-nums">
                {formatInr(subtotal)}
              </span>
            </div>

            <p className="mt-3 rounded-sm border border-[#E8D8DE] bg-[#FCF7F8] px-3.5 py-2.5 text-xs leading-relaxed text-[#66585E]">
              Static storefront preview: your bag is saved in this browser only. Online payment and order submission are not enabled on this site.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#3B3135] px-5 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="inline-flex min-h-[40px] w-full items-center justify-center rounded-sm border border-[#DEC8CF] bg-transparent px-5 text-xs font-medium tracking-[0.06em] text-[#66585E] uppercase transition-colors hover:border-[#3B3135] hover:text-[#3B3135]"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
