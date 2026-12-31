export interface CustomerReview {
  id: string;
  productId: string;
  productName: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  recommendedCategory: 'Skincare' | 'Makeup' | 'Body Care' | 'Beauty Essentials';
  image?: string;
  imageAlt: string;
}

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    productId: 'hydrating-face-serum',
    productName: 'Hydrating Face Serum',
    author: 'Ananya Menon',
    location: 'Bengaluru',
    rating: 5,
    title: 'Calm, dewy hydration from the first morning',
    body: 'I layer two drops on damp skin right after washing and it disappears without tackiness. My skin stays comfortable through long air-conditioned office days.',
    date: 'March 2026',
  },
  {
    id: 'rev-2',
    productId: 'berry-rose-lip-tint',
    productName: 'Lip Tint',
    author: 'Rhea Kulkarni',
    location: 'Mumbai',
    rating: 5,
    title: 'The most natural berry flush',
    body: 'One swipe looks effortless for daytime meetings and a second layer feels polished for dinner. It never dries out my lips the way matte stains usually do.',
    date: 'February 2026',
  },
  {
    id: 'rev-3',
    productId: 'rose-glow-facial-oil',
    productName: 'Rose Glow Facial Oil',
    author: 'Meera Nair',
    location: 'Kochi',
    rating: 5,
    title: 'Feather-light evening glow',
    body: 'I was hesitant about facial oils in humid weather, yet this sinks in cleanly overnight. I wake up with softer, smoother texture every single morning.',
    date: 'February 2026',
  },
  {
    id: 'rev-4',
    productId: 'vitamin-c-face-cream',
    productName: 'Vitamin C Face Cream',
    author: 'Priya Sharma',
    location: 'New Delhi',
    rating: 4,
    title: 'Brightens gently without irritation',
    body: 'The whipped texture feels comforting and sits nicely under sunscreen. Within a few weeks my complexion looked noticeably more even and rested.',
    date: 'January 2026',
  },
  {
    id: 'rev-5',
    productId: 'whipped-body-butter',
    productName: 'Body Butter',
    author: 'Kavya Iyer',
    location: 'Chennai',
    rating: 5,
    title: 'Melts smoothly like silk',
    body: 'A little goes a long way after an evening shower. Subtle floral finish, deeply softening on dry elbows and shoulders, and never feels heavy on cotton sheets.',
    date: 'January 2026',
  },
  {
    id: 'rev-6',
    productId: 'mineral-sunscreen',
    productName: 'Sunscreen',
    author: 'Divya Joshi',
    location: 'Pune',
    rating: 5,
    title: 'Truly invisible daily SPF',
    body: 'No white cast and no shiny T-zone halfway through the afternoon. It has quietly replaced both my primer and my heavy morning cream.',
    date: 'December 2025',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'morning-minimal-ritual',
    category: 'Routine Guide',
    readTime: '3 min read',
    title: 'A Calm Three-Step Morning Routine',
    excerpt:
      'Why gentle cleansing, lightweight hydration, and daily mineral SPF outperform crowded ten-step shelves.',
    paragraphs: [
      'Great skin care rarely depends on using more products. When you focus on a soft low-foam cleanser, one targeted hydrating serum on damp skin, and reliable broad-spectrum sun protection, your barrier stays calm and balanced.',
      'Give each layer thirty quiet seconds to settle before moving to the next. Pressing products gently into the skin with warm palms encourages absorption without unnecessary friction.',
      'Consistency over simplicity beats intensity every time—choose formulas you genuinely enjoy reaching for each morning.',
    ],
    recommendedCategory: 'Skincare',
    image: '/src/assets/images/hero_glow_berry_1798705218482.jpg',
    imageAlt: 'Minimalist morning skincare bottles arranged on travertine stone in soft window light',
  },
  {
    id: 'sheer-berry-color',
    category: 'Soft Color',
    readTime: '2 min read',
    title: 'Wearing Muted Berry Tones Effortlessly',
    excerpt:
      'Simple ways to pair sheer lip and cheek tints with natural skin for an understated everyday finish.',
    paragraphs: [
      'Muted mulberry and soft berry hues flatter almost every undertone because they echo the natural flush of warm skin rather than sitting on top as heavy pigment.',
      'For a two-minute routine, tap a single drop of lip tint onto the apples of your cheeks and blend upward with clean fingertips, then press the remaining sheen across the center of your lips.',
      'Finish with a hint of liquid pearl highlighter along the upper cheekbones for soft luminosity that catches natural daylight.',
    ],
    recommendedCategory: 'Makeup',
    image: '/src/assets/images/prod_lip_tint_1798705218712.jpg',
    imageAlt: 'Frosted berry lip tint tube beside a velvety pigment swatch',
  },
  {
    id: 'evening-self-care',
    category: 'Evening Ritual',
    readTime: '4 min read',
    title: 'Unwinding With Oils & Whipped Butters',
    excerpt:
      'Turn the final ten minutes of your evening into a restorative ritual for both skin and mind.',
    paragraphs: [
      'Nighttime is when skin rests and repairs itself most effectively. After washing away the day, apply hydrating mist or toner followed by two drops of rosehip facial oil warmed between your palms.',
      'For body care, smooth whipped shea butter or moisturizing lotion over slightly damp skin straight after a warm shower to lock in comfort before sleep.',
      'Small sensory rituals—soft lighting, calm scents, unhurried textures—make self-care feel grounding rather than another task on a list.',
    ],
    recommendedCategory: 'Body Care',
    image: '/src/assets/images/about_editorial_still_1798705218168.jpg',
    imageAlt: 'Evening beauty vanity shelf with folded towel, ceramic dish, and frosted jars',
  },
];
