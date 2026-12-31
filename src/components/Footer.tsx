import { Instagram, Globe, Mail } from 'lucide-react';
import type { PageRoute } from '../data/catalog';
import { BrandWordmark } from './BrandMark';
import type { InfoModalType } from './InfoModal';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenInfo: (type: Exclude<InfoModalType, null>) => void;
}

export function Footer({ onNavigate, onOpenInfo }: FooterProps) {
  return (
    <footer className="border-t border-[#E6D5DC] bg-[#F2E4E9] text-[#3B3135]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block text-left transition-opacity hover:opacity-85"
              aria-label="GLOW BERRY home"
            >
              <BrandWordmark emblemSize="md" textClassName="text-2xl sm:text-[26px]" />
            </button>
            <p className="mt-2.5 text-[11px] font-medium tracking-[0.16em] text-[#7E4B5B] uppercase">
              House of Botanical Radiance
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#66585E]">
              Skincare, soft color, and daily body care crafted for calm simplicity and natural radiance.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4D3F45]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('reviews')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('journal')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Journal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Policies & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
              Policies &amp; Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4D3F45]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('contact')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('privacy')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('terms')}
                  className="transition-colors hover:text-[#7E4B5B]"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GLOW BERRY on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DCC4CE] bg-[#FCF7F8] text-[#7E4B5B] transition-colors hover:border-[#7E4B5B] hover:bg-[#FFFFFF]"
              >
                <Instagram className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onOpenInfo('contact')}
                aria-label="Contact GLOW BERRY by email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DCC4CE] bg-[#FCF7F8] text-[#7E4B5B] transition-colors hover:border-[#7E4B5B] hover:bg-[#FFFFFF]"
              >
                <Mail className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Back to GLOW BERRY home page"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DCC4CE] bg-[#FCF7F8] text-[#7E4B5B] transition-colors hover:border-[#7E4B5B] hover:bg-[#FFFFFF]"
              >
                <Globe className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#E1CCD5] pt-6 text-xs text-[#66585E] sm:flex-row sm:items-center">
          <p>&copy; 2026 GLOW BERRY. All rights reserved.</p>
          <p>Static storefront preview · Prices shown in INR (₹)</p>
        </div>
      </div>
    </footer>
  );
}
