import { useState, useEffect } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../data/catalog';
import { BrandWordmark } from './BrandMark';

interface HeaderProps {
  activePage: PageRoute;
  cartCount: number;
  onNavigate: (page: PageRoute) => void;
  onOpenCart: () => void;
}

const NAV_LINKS: Array<{ label: string; page: PageRoute; href: string }> = [
  { label: 'Home', page: 'home', href: '#/' },
  { label: 'Shop', page: 'shop', href: '#/shop' },
  { label: 'Collections', page: 'collections', href: '#/collections' },
  { label: 'Reviews', page: 'reviews', href: '#/reviews' },
  { label: 'Journal', page: 'journal', href: '#/journal' },
  { label: 'About', page: 'about', href: '#/about' },
];

export function Header({
  activePage,
  cartCount,
  onNavigate,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageRoute
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#E8D8DE] bg-[#FCF7F8]/95 backdrop-blur-md'
          : 'border-b border-[#EBDCE1] bg-[#FCF7F8]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Highlighted brand emblem + wordmark */}
        <a
          href="#/"
          onClick={(event) => handleLinkClick(event, 'home')}
          className="whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-85"
          aria-label="GLOW BERRY home"
        >
          <BrandWordmark emblemSize="sm" textClassName="text-[19px] sm:text-[21px]" />
        </a>

        {/* Zone 2: Expanded clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <a
                key={link.page}
                href={link.href}
                onClick={(event) => handleLinkClick(event, link.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative whitespace-nowrap shrink-0 py-1 text-sm font-medium tracking-[0.02em] transition-colors duration-150 ${
                  isActive
                    ? 'text-[#3B3135]'
                    : 'text-[#66585E] hover:text-[#3B3135]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-[#7E4B5B] transition-transform duration-200 ease-out ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Shopping bag primary action (+ responsive menu toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#3B3135] transition-colors duration-150 hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
          >
            <ShoppingBag className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums text-[#7E4B5B]" aria-live="polite">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] text-[#3B3135] transition-colors duration-150 hover:border-[#7E4B5B] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive tablet/mobile drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E8D8DE] bg-[#FCF7F8] px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#ECDCE2]">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <li key={link.page}>
                  <a
                    href={link.href}
                    onClick={(event) => handleLinkClick(event, link.page)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between text-[15px] transition-colors ${
                      isActive
                        ? 'font-semibold text-[#7E4B5B]'
                        : 'font-medium text-[#3B3135] hover:text-[#7E4B5B]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
