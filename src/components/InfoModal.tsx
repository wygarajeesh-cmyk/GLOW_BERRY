import { useEffect } from 'react';
import { X } from 'lucide-react';

export type InfoModalType = 'contact' | 'privacy' | 'terms' | null;

interface InfoModalProps {
  type: InfoModalType;
  onClose: () => void;
}

const CONTENT: Record<
  Exclude<InfoModalType, null>,
  { title: string; subtitle: string; sections: Array<{ heading: string; body: string }> }
> = {
  contact: {
    title: 'Contact Us',
    subtitle: 'We are here to help with product recommendations and routine guidance.',
    sections: [
      {
        heading: 'Client Care',
        body: 'Email: care@glowberry.in · Monday to Saturday, 10:00 AM to 6:00 PM IST.',
      },
      {
        heading: 'Studio Address',
        body: 'GLOW BERRY Beauty Studio, Kala Ghoda, Mumbai, Maharashtra 400001, India.',
      },
      {
        heading: 'Storefront Note',
        body: 'This website is a static editorial storefront demonstration. Messages, online payments, and order submissions are not processed through a backend server.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Simple, transparent handling of your browsing preferences.',
    sections: [
      {
        heading: 'Local Browser Storage',
        body: 'Any products you add to your GLOW BERRY shopping bag are stored exclusively inside your own browser using localStorage so your selections remain available when you return.',
      },
      {
        heading: 'No Tracking or Accounts',
        body: 'This static storefront does not create user accounts, collect personal addresses, run payment gateways, or transmit browsing data to third-party servers.',
      },
      {
        heading: 'Clearing Your Data',
        body: 'You can remove all stored bag selections at any time by choosing Clear Bag inside the shopping bag drawer or clearing your browser storage.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    subtitle: 'Guidelines for using the GLOW BERRY storefront.',
    sections: [
      {
        heading: 'Informational Storefront',
        body: 'GLOW BERRY is presented here as a static e-commerce storefront showcasing product photography, descriptions, categories, and indicative Indian Rupee (₹) pricing.',
      },
      {
        heading: 'No Online Transactions',
        body: 'Adding an item to your shopping bag does not place an order or charge any payment method. No binding purchase agreement is formed on this site.',
      },
      {
        heading: 'Brand Content',
        body: 'All brand copy, layout elements, and visual presentations belong to GLOW BERRY and are intended for storefront display purposes.',
      },
    ],
  },
};

export function InfoModal({ type, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [type, onClose]);

  if (!type) return null;
  const info = CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        className="fixed inset-0 bg-[#3B3135]/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg rounded-sm bg-[#FCF7F8] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${info.title}`}
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#DEC8CF] bg-[#FFFFFF] text-[#3B3135] transition-colors hover:border-[#7E4B5B] hover:text-[#7E4B5B]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium tracking-[0.14em] text-[#7E4B5B] uppercase">
          GLOW BERRY
        </p>
        <h2
          id="info-modal-title"
          className="font-display mt-2 text-3xl font-normal text-[#3B3135]"
        >
          {info.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#66585E]">
          {info.subtitle}
        </p>

        <div className="mt-6 space-y-5 border-t border-[#E8D8DE] pt-6">
          {info.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="text-sm font-semibold text-[#3B3135]">
                {section.heading}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#66585E]">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-8 inline-flex min-h-[42px] w-full items-center justify-center rounded-sm bg-[#3B3135] px-6 text-xs font-medium tracking-[0.08em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#7E4B5B]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
