# GLOW BERRY — Beauty & Skincare Storefront

A calm, editorial e-commerce storefront for **GLOW BERRY**, built around warm neutral tones, generous whitespace, and smooth client-side shopping interactions.

## Brand Identity

- **Palette**
  - Milk Blossom: `#FCF7F8`
  - Pastel Blush Veil: `#F6E9ED`
  - Soft Sage Mist: `#EFF4F1`
  - Deep Pastel Rose: `#7E4B5B` (hover `#673B49`)
  - Soft Cocoa Charcoal: `#3B3135`
  - Pastel Mauve Footer: `#F2E4E9`
- **Typography**
  - Headings & Brand Wordmark: **Playfair Display**
  - Navigation, Body & Pricing: **DM Sans**

## Storefront Features

- **Multi-Page Navigation (6 Pages)**: Dedicated hash-routed pages (`Home`, `Shop`, `Collections`, `Reviews`, `Journal`, `About`) with active page indicators, browser history support, live shopping bag counter, and responsive mobile menu.
- **Editorial Hero Section**: Split layout featuring `"Your Glow. Your Way."`, studio campaign photography, and direct navigation into the shop and collections pages.
- **Clickable Product Collections**: Category cards (`Skincare`, `Makeup`, `Body Care`, `Beauty Essentials`) with studio photography and live product counts that open the Shop page filtered to that collection.
- **Expanded Catalog (16 Products)**: Curated essentials across Skincare, Makeup, Body Care, and Beauty Essentials priced in Indian Rupees (`₹`), featuring 10 original aesthetic studio photographs alongside matching pastel packaging illustrations, with instant category filtering, sorting, live keyword search, quick-view product details, and tactile Add to Cart confirmation.
- **Customer Reviews**: Rating overview, star-breakdown filtering, product-level review links, Home preview section, and a working Write a Review form persisted locally in browser `localStorage`.
- **Beauty Journal**: Editorial guides on routines and self-care with a clean reader modal and direct links to matching product categories.
- **Persistent Shopping Bag Drawer**: Slide-over bag with quantity steppers, item removal, live subtotal calculation, and browser `localStorage` persistence. Includes an explicit notice that this is a static preview without payment processing or order submission.
- **About Us & Collection Banner**: `"Beauty, Simply."` brand narrative, core philosophy pillars, and `"Discover Your Everyday Glow"` promotional banner.
- **Complete Footer**: Working dialogs for Contact Us, Privacy Policy, and Terms and Conditions, plus social links.

## Local Development

```bash
npm install
npm run dev
```

To build the static production bundle:

```bash
npm run build
```

## Deploying to GitHub Pages

1. Push the repository to GitHub.
2. In `vite.config.ts`, set `base: './'` if deploying to a project subpath (`https://<username>.github.io/<repo>/`).
3. Run `npm run build` to generate the static `dist/` folder (or configure a GitHub Actions workflow using `actions/upload-pages-artifact` pointing at `./dist` and `actions/deploy-pages`).
4. In your repository settings under **Pages**, choose the **GitHub Actions** source (or serve from the built static output branch).

## Project Notes

- No backend server, database, or external API key is required for storefront browsing or shopping bag management.
- All prices are displayed in INR (`₹`) for illustrative catalog display.
- Online payment and checkout submission are intentionally omitted.
