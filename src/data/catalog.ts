export type PageRoute = 'home' | 'shop' | 'collections' | 'reviews' | 'journal' | 'about';

export type CategoryName =
  | 'All'
  | 'Skincare'
  | 'Makeup'
  | 'Body Care'
  | 'Beauty Essentials';

export type PlateType =
  | 'serum'
  | 'cream'
  | 'oil'
  | 'lip'
  | 'lotion'
  | 'cleanser'
  | 'sunscreen'
  | 'butter'
  | 'bodycare'
  | 'toner'
  | 'blush'
  | 'balm'
  | 'highlighter'
  | 'scrub'
  | 'handcream'
  | 'mist'
  | 'lipmask';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryName, 'All'>;
  priceInr: number;
  volume: string;
  description: string;
  longDescription: string;
  ritual: string;
  keyNotes: string[];
  image?: string;
  imageAlt: string;
  plateType: PlateType;
  editionNote?: string;
}

export interface CategoryInfo {
  id: Exclude<CategoryName, 'All'>;
  title: Exclude<CategoryName, 'All'>;
  subtitle: string;
  image?: string;
  imageAlt: string;
  plateType: PlateType;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_glow_berry_1798705218482.jpg',
  alt: 'GLOW BERRY frosted glass serum dropper bottle, blush cream jar, and rose facial oil arranged on a pale travertine block in warm morning light',
};

export const ABOUT_IMAGE = {
  src: '/src/assets/images/about_editorial_still_1798705218168.jpg',
  alt: 'Sunlit minimalist vanity shelf with folded blush linen towel, matte ceramic soap dish, and frosted skincare vessels',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'Skincare',
    title: 'Skincare',
    subtitle: 'Serums, creams & daily cleansers',
    image: '/src/assets/images/prod_hydrating_serum_1798705217269.jpg',
    imageAlt: 'Minimalist frosted hydrating face serum bottle on light stone',
    plateType: 'serum',
  },
  {
    id: 'Makeup',
    title: 'Makeup',
    subtitle: 'Soft-focus tints & effortless color',
    image: '/src/assets/images/prod_lip_tint_1798705218712.jpg',
    imageAlt: 'Berry rose frosted lip tint tube with velvet blush ribbon',
    plateType: 'lip',
  },
  {
    id: 'Body Care',
    title: 'Body Care',
    subtitle: 'Velvet lotions & whipped butters',
    image: '/src/assets/images/prod_pastel_body_butter_1798706036856.jpg',
    imageAlt: 'Pastel lavender-blush ceramic jar of whipped body butter beside lavender sprigs',
    plateType: 'bodycare',
  },
  {
    id: 'Beauty Essentials',
    title: 'Beauty Essentials',
    subtitle: 'Daily protection & ritual staples',
    image: '/src/assets/images/prod_rose_glow_oil_1798705217960.jpg',
    imageAlt: 'Rose gold apothecary facial oil bottle glowing in morning sunlight',
    plateType: 'oil',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'hydrating-face-serum',
    name: 'Hydrating Face Serum',
    category: 'Skincare',
    priceInr: 1290,
    volume: '30 ml',
    description:
      'Weightless multi-molecular hydration with damask rosewater for dewy, cushioned skin.',
    longDescription:
      'A silky, fast-absorbing daily serum crafted to replenish moisture across every layer of the skin without heaviness or stickiness. Designed to layer smoothly beneath moisturizer and mineral sunscreen.',
    ritual: 'Press 2 to 3 drops gently onto damp skin morning and evening before cream.',
    keyNotes: ['Hyaluronic Acid', 'Rosewater', 'Niacinamide'],
    image: '/src/assets/images/prod_hydrating_serum_1798705217269.jpg',
    imageAlt: 'Frosted glass bottle of GLOW BERRY Hydrating Face Serum with ivory dropper cap on travertine stone',
    plateType: 'serum',
    editionNote: 'Bestseller',
  },
  {
    id: 'vitamin-c-face-cream',
    name: 'Vitamin C Face Cream',
    category: 'Skincare',
    priceInr: 1450,
    volume: '50 g',
    description:
      'Whipped brightening moisturizer that softens dullness and seals in lasting radiance.',
    longDescription:
      'Balanced with stable Vitamin C and soothing squalane, this velvet-rich face cream comforts dry patches while promoting a luminous, even-toned finish throughout the day.',
    ritual: 'Warm a pearl-sized amount between fingertips and smooth upward across face and neck.',
    keyNotes: ['Vitamin C', 'Plant Squalane', 'Shea Butter'],
    image: '/src/assets/images/prod_vitamin_c_cream_1798705217994.jpg',
    imageAlt: 'Frosted ivory glass jar of GLOW BERRY Vitamin C Face Cream beside a smooth cream swatch',
    plateType: 'cream',
  },
  {
    id: 'rose-glow-facial-oil',
    name: 'Rose Glow Facial Oil',
    category: 'Skincare',
    priceInr: 1690,
    volume: '30 ml',
    description:
      'Cold-pressed botanical rosehip blend that nourishes skin for a calm, lit-from-within sheen.',
    longDescription:
      'An airy, dry-touch facial oil pressed from organic rosehip seeds, sweet almond, and subtle berry extracts. Restores suppleness overnight or mixes into foundation for an effortless satin finish.',
    ritual: 'Pat 2 drops over your moisturizer as the final step of your evening routine.',
    keyNotes: ['Rosehip Oil', 'Jojoba', 'Vitamin E'],
    image: '/src/assets/images/prod_rose_glow_oil_1798705217960.jpg',
    imageAlt: 'Square glass dropper bottle of GLOW BERRY Rose Glow Facial Oil glowing on pale blush marble',
    plateType: 'oil',
    editionNote: 'Signature',
  },
  {
    id: 'berry-rose-lip-tint',
    name: 'Lip Tint',
    category: 'Makeup',
    priceInr: 790,
    volume: '6 ml',
    description:
      'Buildable soft berry-rose stain infused with conditioning oils for plush, effortless color.',
    longDescription:
      'A cushiony, non-drying lip and cheek tint in our signature muted berry rose shade. One swipe leaves a natural watercolor flush; a second layer creates refined evening definition.',
    ritual: 'Swipe directly onto bare lips or tap softly onto the apples of cheeks and blend.',
    keyNotes: ['Berry Seed Oil', 'Candelilla Wax', 'Peptides'],
    image: '/src/assets/images/prod_lip_tint_1798705218712.jpg',
    imageAlt: 'Minimalist frosted glass GLOW BERRY Lip Tint tube resting next to a berry rose pigment swatch and blush ribbon',
    plateType: 'lip',
  },
  {
    id: 'moisturizing-lotion',
    name: 'Moisturizing Lotion',
    category: 'Body Care',
    priceInr: 980,
    volume: '200 ml',
    description:
      'Silky everyday body lotion that absorbs in seconds with a delicate warm floral finish.',
    longDescription:
      'Formulated with oat milk, glycerin, and botanical emollients to leave skin supple and lightly scented after bathing, never greasy against linen or clothing.',
    ritual: 'Massage generously onto slightly damp skin immediately after showering.',
    keyNotes: ['Oat Milk', 'Sweet Almond', 'Glycerin'],
    image: '/src/assets/images/prod_pastel_lotion_1798706035695.jpg',
    imageAlt: 'Frosted pastel blush-ivory pump bottle of GLOW BERRY Moisturizing Lotion on travertine stone',
    plateType: 'lotion',
  },
  {
    id: 'gentle-face-wash',
    name: 'Gentle Face Wash',
    category: 'Skincare',
    priceInr: 690,
    volume: '120 ml',
    description:
      'Low-foam botanical gel cleanser that lifts impurities while respecting your skin barrier.',
    longDescription:
      'A pH-balanced, fragrance-light daily wash that rinses clean without tightness. Leaves sensitive and combination skin calm, refreshed, and ready for hydration.',
    ritual: 'Lather a coin-sized amount with lukewarm water, massage gently, and rinse clean.',
    keyNotes: ['Chamomile', 'Aloe Vera', 'B5 Panthenol'],
    image: '/src/assets/images/prod_pastel_cleanser_1798706034388.jpg',
    imageAlt: 'Translucent pastel sage-mint bottle of GLOW BERRY Gentle Face Wash with delicate foam bubbles',
    plateType: 'cleanser',
  },
  {
    id: 'mineral-sunscreen',
    name: 'Sunscreen',
    category: 'Beauty Essentials',
    priceInr: 890,
    volume: '50 ml',
    description:
      'Invisible broad-spectrum SPF 50 protection with a soft, zero-white-cast satin finish.',
    longDescription:
      'Lightweight everyday UV defense crafted for warm climates. Smooths effortlessly over serum and moisturizer with zero chalky residue or midday shine.',
    ritual: 'Apply generously as the final morning step 15 minutes before sun exposure.',
    keyNotes: ['SPF 50 PA++++', 'Centella', 'Vitamin E'],
    image: '/src/assets/images/prod_pastel_sunscreen_1798706035779.jpg',
    imageAlt: 'Matte pastel buttercream GLOW BERRY Sunscreen tube resting on soft linen beside a travertine pebble',
    plateType: 'sunscreen',
  },
  {
    id: 'whipped-body-butter',
    name: 'Body Butter',
    category: 'Body Care',
    priceInr: 1150,
    volume: '180 g',
    description:
      'Rich whipped shea and berry balm that melts on contact to comfort dry skin.',
    longDescription:
      'Slow-whipped for a cloud-soft texture that deeply conditions elbows, shoulders, and legs. Infused with unrefined shea, cocoa butter, and a hint of soft rose.',
    ritual: 'Smooth generously over dry areas before bed or after an evening soak.',
    keyNotes: ['Raw Shea', 'Cocoa Butter', 'Wild Rose'],
    image: '/src/assets/images/prod_pastel_body_butter_1798706036856.jpg',
    imageAlt: 'Pastel lavender-blush ceramic jar of GLOW BERRY whipped Body Butter opened to show cream swirl',
    plateType: 'butter',
    editionNote: 'Small Batch',
  },
  {
    id: 'rosewater-hydrating-toner',
    name: 'Rosewater Hydrating Toner',
    category: 'Skincare',
    priceInr: 820,
    volume: '150 ml',
    description:
      'Alcohol-free botanical toner that calms, balances, and preps skin after cleansing.',
    longDescription:
      'Distilled damask rosewater blended with soothing aloe and glycerin restores immediate hydration and refines skin texture without stinging or tightness.',
    ritual: 'Sweep gently across clean skin with a cotton pad or press in with palms.',
    keyNotes: ['Damask Rose', 'Aloe Vera', 'Glycerin'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Rosewater Hydrating Toner bottle',
    plateType: 'toner',
  },
  {
    id: 'velvet-cream-blush',
    name: 'Cream Blush',
    category: 'Makeup',
    priceInr: 850,
    volume: '8 g',
    description:
      'Airy cream-to-powder cheek color in a soft berry-peach flush that blends effortlessly.',
    longDescription:
      'A buildable velvet compact crafted with plant squalane so pigment melts straight into bare skin or foundation without settling into texture.',
    ritual: 'Tap lightly onto cheekbones with clean fingertips and blend outward toward temples.',
    keyNotes: ['Plant Squalane', 'Berry Extract', 'Vitamin E'],
    image: '/src/assets/images/prod_pastel_cream_blush_1798706038020.jpg',
    imageAlt: 'Open matte pastel pink GLOW BERRY Cream Blush compact beside a smooth rose-petal swatch',
    plateType: 'blush',
    editionNote: 'New',
  },
  {
    id: 'tinted-lip-balm',
    name: 'Tinted Lip Balm',
    category: 'Makeup',
    priceInr: 590,
    volume: '4.2 g',
    description:
      'Everyday cushioning lip balm with a sheer wash of natural rose tint.',
    longDescription:
      'Formulated with unrefined shea butter and jojoba oil to condition dry lips while imparting a healthy, effortless sheen suited to daily wear.',
    ritual: 'Glide across lips whenever moisture and subtle color are needed.',
    keyNotes: ['Shea Butter', 'Jojoba Oil', 'Sweet Almond'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Tinted Lip Balm tube',
    plateType: 'balm',
  },
  {
    id: 'luminous-highlighter-drops',
    name: 'Highlighter Drops',
    category: 'Makeup',
    priceInr: 1120,
    volume: '15 ml',
    description:
      'Silky liquid champagne-pearl drops for a refined, lit-from-within radiance.',
    longDescription:
      'Ultra-fine mineral pearls suspended in a hydrating botanical serum deliver soft luminosity across high points of the face without heavy glitter.',
    ritual: 'Dot onto cheekbones and brow bones, or mix one drop into daily moisturizer.',
    keyNotes: ['Mineral Pearl', 'Rosehip', 'Squalane'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Highlighter Drops dropper bottle',
    plateType: 'highlighter',
    editionNote: 'New',
  },
  {
    id: 'sugar-rose-body-scrub',
    name: 'Sugar Rose Body Scrub',
    category: 'Body Care',
    priceInr: 1050,
    volume: '220 g',
    description:
      'Fine exfoliating cane sugar polish infused with rose petals and nourishing oils.',
    longDescription:
      'Gently buffs away dryness while leaving a velvety layer of sweet almond and coconut oils so skin feels smooth and conditioned straight out of the shower.',
    ritual: 'Massage onto damp skin in slow circular motions twice weekly, then rinse warm.',
    keyNotes: ['Cane Sugar', 'Sweet Almond', 'Rose Petals'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Sugar Rose Body Scrub jar',
    plateType: 'scrub',
  },
  {
    id: 'velvet-hand-cream',
    name: 'Velvet Hand Cream',
    category: 'Body Care',
    priceInr: 490,
    volume: '60 ml',
    description:
      'Non-greasy daily hand balm with chamomile and shea for supple, comforted skin.',
    longDescription:
      'Sized for your desk or handbag, this quick-absorbing cream softens cuticles and dry palms with a delicate, comforting botanical scent.',
    ritual: 'Smooth a pea-sized drop over hands and cuticles after washing.',
    keyNotes: ['Chamomile', 'Shea Butter', 'Oat Kernel'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Velvet Hand Cream tube',
    plateType: 'handcream',
  },
  {
    id: 'botanical-face-mist',
    name: 'Botanical Face Mist',
    category: 'Beauty Essentials',
    priceInr: 760,
    volume: '100 ml',
    description:
      'Ultra-fine refreshing facial mist that revives tired skin and sets soft makeup.',
    longDescription:
      'A calming micro-mist combining organic rose hydrosol, cucumber extract, and soothing panthenol for an instant veil of comfort throughout the day.',
    ritual: 'Hold at arm length, close eyes, and spritz lightly over face anytime.',
    keyNotes: ['Rose Hydrosol', 'Cucumber', 'Panthenol'],
    image: '/src/assets/images/prod_pastel_face_mist_1798706037258.jpg',
    imageAlt: 'Slender frosted glass GLOW BERRY Botanical Face Mist bottle with soft pink rose petal on pink stone',
    plateType: 'mist',
    editionNote: 'New',
  },
  {
    id: 'overnight-lip-mask',
    name: 'Overnight Lip Mask',
    category: 'Beauty Essentials',
    priceInr: 720,
    volume: '15 g',
    description:
      'Plush berry-infused sleeping balm that softens and restores lips overnight.',
    longDescription:
      'A rich, cocooning balm blended with berry seed oils, shea, and vitamin E that locks in deep moisture so you wake up to smooth, rested lips.',
    ritual: 'Apply a generous layer as the final step of your evening skincare ritual.',
    keyNotes: ['Berry Seed Oil', 'Murumuru Butter', 'Vitamin E'],
    imageAlt: 'Minimalist studio illustration of GLOW BERRY Overnight Lip Mask pot',
    plateType: 'lipmask',
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getCategoryCount(category: CategoryName): number {
  if (category === 'All') return PRODUCTS.length;
  return PRODUCTS.filter((product) => product.category === category).length;
}
