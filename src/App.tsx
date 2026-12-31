import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CategoriesSection } from './components/CategoriesSection';
import { CollectionBanner } from './components/CollectionBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal, type InfoModalType } from './components/InfoModal';
import { JournalSection } from './components/JournalSection';
import { ProductModal } from './components/ProductModal';
import { ProductSection } from './components/ProductSection';
import { ReviewsSection } from './components/ReviewsSection';
import {
  PRODUCTS,
  type CategoryName,
  type PageRoute,
  type Product,
} from './data/catalog';
import { INITIAL_REVIEWS, type CustomerReview } from './data/reviews';

const CART_STORAGE_KEY = 'glow-berry-bag-v1';
const REVIEWS_STORAGE_KEY = 'glow-berry-reviews-v1';

interface StoredCartEntry {
  productId: string;
  quantity: number;
}

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'GLOW BERRY — Your Glow. Your Way.',
  shop: 'Shop — GLOW BERRY',
  collections: 'Collections — GLOW BERRY',
  reviews: 'Reviews — GLOW BERRY',
  journal: 'Journal — GLOW BERRY',
  about: 'About Us — GLOW BERRY',
};

const ROUTE_HASHES: Record<PageRoute, string> = {
  home: '#/',
  shop: '#/shop',
  collections: '#/collections',
  reviews: '#/reviews',
  journal: '#/journal',
  about: '#/about',
};

function parseRouteFromHash(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (cleaned === 'shop') return 'shop';
  if (cleaned === 'collections') return 'collections';
  if (cleaned === 'reviews') return 'reviews';
  if (cleaned === 'journal') return 'journal';
  if (cleaned === 'about') return 'about';
  return 'home';
}

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCartEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((item) => item.id === entry.productId);
        if (!product || typeof entry.quantity !== 'number' || entry.quantity < 1) {
          return null;
        }
        return { product, quantity: Math.floor(entry.quantity) };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function loadInitialReviews(): CustomerReview[] {
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return INITIAL_REVIEWS;
    const custom = JSON.parse(raw) as CustomerReview[];
    if (!Array.isArray(custom)) return INITIAL_REVIEWS;
    return [...custom, ...INITIAL_REVIEWS];
  } catch {
    return INITIAL_REVIEWS;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadInitialCart());
  const [reviews, setReviews] = useState<CustomerReview[]>(() => loadInitialReviews());
  const [reviewProductFilter, setReviewProductFilter] = useState<string>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryName>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      setActivePage(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    try {
      const serialized: StoredCartEntry[] = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(serialized));
    } catch {
      // Ignore storage quota or private-browsing errors cleanly
    }
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const navigateTo = (page: PageRoute) => {
    if (page !== 'reviews') {
      setReviewProductFilter('all');
    }
    setActivePage(page);
    const nextHash = ROUTE_HASHES[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: entry.quantity + quantity }
            : entry
        );
      }
      return [...prev, { product, quantity }];
    });
    setAnnouncement(`${product.name} added to your shopping bag.`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAnnouncement('Shopping bag cleared.');
  };

  const handleAddReview = (input: Omit<CustomerReview, 'id' | 'date'>) => {
    const newReview: CustomerReview = {
      ...input,
      id: `user-rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    };
    setReviews((prev) => {
      const next = [newReview, ...prev];
      try {
        const userOnly = next.filter((item) => item.id.startsWith('user-rev-'));
        window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userOnly));
      } catch {
        // Ignore storage errors gracefully
      }
      return next;
    });
    setAnnouncement(`Thank you, ${input.author}. Your review has been added.`);
  };

  const handleSelectCategoryCard = (category: CategoryName) => {
    setSelectedCategory(category);
    setSearchQuery('');
    navigateTo('shop');
  };

  const handleShopCollection = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    navigateTo('shop');
  };

  const handleViewProductReviews = (productId: string) => {
    setActiveProduct(null);
    setReviewProductFilter(productId);
    setActivePage('reviews');
    window.location.hash = ROUTE_HASHES.reviews;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FCF7F8] text-[#3B3135]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#3B3135] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Header
        activePage={activePage}
        cartCount={totalCartCount}
        onNavigate={navigateTo}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && (
          <>
            <Hero onNavigate={navigateTo} />
            <ProductSection
              selectedCategory="All"
              onCategoryChange={handleSelectCategoryCard}
              searchQuery=""
              onSearchChange={() => {}}
              onAddToCart={(product) => handleAddToCart(product, 1)}
              onInspectProduct={(product) => setActiveProduct(product)}
              previewLimit={4}
              onViewAll={handleShopCollection}
            />
            <ReviewsSection
              reviews={reviews}
              onAddReview={handleAddReview}
              previewLimit={3}
              onNavigate={navigateTo}
            />
            <CollectionBanner onShopCollection={handleShopCollection} />
          </>
        )}

        {activePage === 'shop' && (
          <ProductSection
            isPage
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onAddToCart={(product) => handleAddToCart(product, 1)}
            onInspectProduct={(product) => setActiveProduct(product)}
          />
        )}

        {activePage === 'collections' && (
          <>
            <CategoriesSection isPage onSelectCategory={handleSelectCategoryCard} />
            <CollectionBanner onShopCollection={handleShopCollection} />
          </>
        )}

        {activePage === 'reviews' && (
          <ReviewsSection
            key={reviewProductFilter}
            isPage
            reviews={reviews}
            onAddReview={handleAddReview}
            initialProductFilter={reviewProductFilter}
          />
        )}

        {activePage === 'journal' && (
          <>
            <JournalSection onExploreCategory={handleSelectCategoryCard} />
            <CollectionBanner onShopCollection={handleShopCollection} />
          </>
        )}

        {activePage === 'about' && (
          <>
            <AboutSection
              isPage
              onNavigate={navigateTo}
              onOpenContact={() => setInfoModal('contact')}
            />
            <ReviewsSection
              reviews={reviews}
              onAddReview={handleAddReview}
              previewLimit={3}
              onNavigate={navigateTo}
            />
            <CollectionBanner onShopCollection={handleShopCollection} />
          </>
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onOpenInfo={(type) => setInfoModal(type)}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onExploreProducts={() => {
          setCartOpen(false);
          handleShopCollection();
        }}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ProductModal
        product={activeProduct}
        reviews={reviews}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
        onViewReviews={handleViewProductReviews}
      />

      <InfoModal type={infoModal} onClose={() => setInfoModal(null)} />
    </div>
  );
}
