/**
 * ============================================================================
 * CRUMB THEORY — WEBSITE COPY, HEADINGS, IMAGES & BAKERY INFO
 * ============================================================================
 * Edit any section heading, description, button label, image path, pickup
 * window, delivery fee, or placeholder details below without touching UI code.
 */

export const IMAGE_ASSETS = {
  // Existing bundled editorial assets (used automatically as fallbacks until you upload replacements)
  heroCounter: '/src/assets/images/hero_crumb_theory_counter_1796636563675.jpg',
  cookiePullPortrait: '/src/assets/images/editorial_cookie_pull_1796636971947.jpg',
  brownieStackPortrait: '/src/assets/images/editorial_brownie_fudge_1796636972950.jpg',
  celebrationCakePortrait: '/src/assets/images/editorial_celebration_cake_1796636973394.jpg',
  wholesomeOverheadSpread: '/src/assets/images/editorial_wholesome_spread_1796636973410.jpg',
  browniesAndCookies: '/src/assets/images/indulgent_brownies_cookies_1796636564616.jpg',
  cakeAndCupcakes: '/src/assets/images/indulgent_cake_cupcakes_1796636564922.jpg',
  dessertBoxOverhead: '/src/assets/images/indulgent_dessert_box_1796636564540.jpg',
  bananaBreadAndOats: '/src/assets/images/wholesome_banana_oat_1796636564652.jpg',
  granolaAndBites: '/src/assets/images/wholesome_granola_bites_1796636566520.jpg',
};

export const BAKERY_INFO = {
  name: 'Crumb Theory',
  tagline: 'A modern artisan home bakery offering indulgent desserts and wholesome baked goods.',
  currencyCode: 'INR',
  currencySymbol: '₹',
  currencyLocale: 'en-IN',
  deliveryFee: 49,
  freeDeliveryThreshold: 699,
  pickupWindows: [
    'Friday Morning (9:00 AM – 12:00 PM)',
    'Friday Afternoon (2:00 PM – 5:30 PM)',
    'Saturday Morning (9:30 AM – 1:00 PM)',
    'Sunday Brunch Window (10:00 AM – 1:00 PM)',
  ],
  demoNotice:
    'Simulated bakery storefront created for an academic project. No real payments are processed and no orders or enquiries are transmitted to an external bakery.',
  contact: {
    neighborhoodNote:
      'Simulated local pickup & neighbourhood delivery (replace with actual bakery pickup details when launching).',
    hoursNote: 'Editable baking schedule · Custom cake pre-orders recommended in advance',
    emailPlaceholder: 'bakery-email@placeholder.example',
    phonePlaceholder: '+91 00000 00000 (placeholder)',
    socialLinks: [
      { label: 'Instagram (Add link)', href: '#contact' },
      { label: 'Pinterest (Add link)', href: '#contact' },
    ],
  },
};

export function formatCurrency(amount: number): string {
  const isWhole = Number.isInteger(amount);
  const formattedNumber = new Intl.NumberFormat(BAKERY_INFO.currencyLocale, {
    minimumFractionDigits: isWhole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${BAKERY_INFO.currencySymbol}${formattedNumber}`;
}

export const NAVIGATION_CONTENT = {
  links: [
    { label: 'Bestsellers', href: '#bestsellers' },
    { label: 'Indulgent', href: '#indulgent' },
    { label: 'Wholesome', href: '#wholesome' },
    { label: 'Custom Cakes', href: '#custom-cakes' },
    { label: 'Menu', href: '#menu' },
    { label: 'About Us', href: '#about' },
  ],
  mobileExtraLink: { label: 'Gallery', href: '#gallery' },
  bagLabel: 'Bag',
};

export const HERO_CONTENT = {
  eyebrow: 'Modern Artisan Home Bakery · Pickup & Local Delivery',
  headline: 'Butter, dark cocoa, and honest morning crumbs.',
  subtitle:
    'Small-batch indulgent brownies, cookies, cakes, and cupcakes baked alongside wholesome protein bars, overnight oats, banana bread, granola, and energy bites.',
  primaryCta: 'Shop Bestsellers',
  indulgentCta: 'Indulgent Menu',
  wholesomeCta: 'Wholesome Menu',
  sideNotes: [
    'Indulgent & Wholesome Bakes',
    `Complimentary local delivery on orders ${formatCurrency(BAKERY_INFO.freeDeliveryThreshold)}+`,
    'Quotation-based custom cakes & pre-orders',
  ],
  image: '/images/hero/hero-banner.jpg',
  fallbackImage: IMAGE_ASSETS.heroCounter,
  imageAlt:
    'Crumb Theory morning counter spread with brownies, cookies, celebration cake, and banana bread',
};

export const BESTSELLERS_CONTENT = {
  eyebrow: 'Featured Selections',
  heading: 'Counter Highlights',
  description:
    'A curated preview from both our Indulgent and Wholesome collections—ready to add straight to your bag.',
  viewAllLabel: 'Full Menu',
};

export const COLLECTIONS_CONTENT = {
  indulgent: {
    eyebrow: 'Collection 01 · Indulgent',
    heading: 'Fudgy brownies, crisp-edged cookies, layered cakes, and cupcakes.',
    description:
      'Crafted for celebrations, gifting, and everyday cravings—featuring single-serve brownies, bakery cookies, weight-selectable whole cakes, and cupcakes & muffins.',
    ctaLabel: 'Browse All Indulgent Bakes',
    mainImage: '/images/collections/indulgent-collection.jpg',
    mainFallbackImage: IMAGE_ASSETS.cakeAndCupcakes,
    mainImageAlt: 'Layered celebration cake and cocoa cupcakes from the Indulgent collection',
    secondaryImage: IMAGE_ASSETS.browniesAndCookies,
    secondaryFallbackImage: IMAGE_ASSETS.browniesAndCookies,
    secondaryImageAlt: 'Fudgy brownies and crisp-edged cookies from the Indulgent collection',
    captionNote:
      'Select any category above to jump directly into the catalogue, or scroll down for custom cake enquiries.',
  },
  wholesome: {
    eyebrow: 'Collection 02 · Wholesome',
    heading: 'Everyday bakes for families, students, and busy mornings.',
    description:
      'Single-serve protein bars, overnight oat jars, banana bread slices, 100g granola packs, and energy bites designed for convenient daily enjoyment.',
    ctaLabel: 'Browse All Wholesome Bakes',
    mainImage: '/images/collections/wholesome-collection.jpg',
    mainFallbackImage: IMAGE_ASSETS.wholesomeOverheadSpread,
    mainImageAlt:
      'Overhead spread of wholesome banana bread, oats, granola, and energy bites',
    highlights: [
      { title: 'Protein Bars & Bites', detail: 'Convenient single-serve portions' },
      { title: 'Oats & Granola', detail: 'Individual jars and 100g packs' },
      { title: 'Banana Bread', detail: 'Freshly sliced loaves' },
    ],
  },
};

export const CUSTOM_CAKES_CONTENT = {
  eyebrow: 'Custom Cakes & Pre-Orders',
  heading: 'Quotation-based celebration cakes tailored to your occasion.',
  description:
    'Looking for a custom birthday, anniversary, or milestone cake? Share your preferred size, flavour, filling, design notes, and inspiration photos below. We review every enquiry individually before confirming design, availability, and final pricing.',
  portraitImage: '/images/custom-cakes/custom-cake-portrait.jpg',
  portraitFallbackImage: IMAGE_ASSETS.celebrationCakePortrait,
  portraitImageAlt:
    'Two-tier celebration cake inspiration portrait on ceramic stand',
  occasionOptions: [
    'Birthday',
    'Anniversary',
    'Graduation / Milestone',
    'Family Gathering',
    'Baby Shower',
    'Corporate / Studio Event',
    'Other',
  ],
  sizeOptions: [
    '0.5 kg',
    '1 kg',
    '1.5 kg',
    '2 kg',
    '2.5 kg+ / Multi-tier (Custom)',
  ],
  flavourOptions: [
    'Classic Chocolate',
    'Belgian Chocolate',
    'Red Velvet',
    'Vanilla Berry',
    'Black Forest',
    'Coffee Mocha',
    'Tiramisu',
    'Other (Specify in design notes)',
  ],
  fillingOptions: [
    'Dark Chocolate Ganache',
    'Salted Caramel',
    'Berry Compote & Cream',
    'Cream Cheese Frosting',
    'Coffee Espresso Cream',
    'Vanilla Bean Buttercream',
    'No preference / Baker recommendation',
  ],
  highlights: [
    { title: 'Quotation Based', detail: 'Final price confirmed after review' },
    { title: 'Inspiration Uploads', detail: 'Attach multiple reference photos' },
    { title: 'Pre-Order Review', detail: 'Design & date availability check' },
  ],
};

export const MENU_SECTION_CONTENT = {
  eyebrow: 'Complete Bakery Catalogue',
  heading: 'The Bakehouse Menu',
  searchPlaceholder: 'Search brownies, cakes, oats, granola...',
  emptyHeading: 'No bakes match that filter',
  emptyDescription:
    'Clear your search or switch back to view all Indulgent and Wholesome products.',
  resetLabel: 'Show All Bakes',
};

export const GALLERY_CONTENT = {
  eyebrow: 'Visual Journal',
  heading: 'Studio Baking Moodboard',
  subtitle:
    'Editorial pastry studies representing our aesthetic direction while final product photographs are prepared.',
};

export const CONCEPT_NOTES_CONTENT = {
  eyebrow: 'Academic Concept & Craft',
  heading: 'Balancing indulgence and everyday nourishment.',
  helperNote:
    'Crumb Theory is a simulated modern home bakery concept built as an academic project—no external reviews or real orders are fabricated.',
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Crumb Theory',
  heading: 'Good things come out of the oven.',
  paragraphs: [
    "At Crumb Theory, we believe there's always room for something freshly baked. From rich, chocolatey brownies and soft cookies to comforting banana bread and wholesome oat jars, our menu brings together a little bit of everything.",
    "Whether you're in the mood for an indulgent treat or looking for something a little more wholesome, there's something here for you. Take a look around, find your favourites, and make yourself at home.",
  ],
  pillars: [
    {
      title: 'Two ways to enjoy',
      detail: 'Explore our indulgent bakes and wholesome favourites.',
    },
    {
      title: 'Something for every occasion',
      detail: 'From everyday treats to cakes for celebrations.',
    },
    {
      title: 'Made to order',
      detail: 'Custom cake enquiries are welcome.',
    },
  ],
  image: '/images/about/about-bakery.jpg',
  fallbackImage: IMAGE_ASSETS.granolaAndBites,
  imageAlt: 'Wholesome granola bowl and hand-rolled energy bites',
};

export const FAQ_SECTION_CONTENT = {
  eyebrow: 'Questions & Details',
  heading: 'Frequently Asked',
  subtitle:
    'Helpful answers about our Indulgent and Wholesome bakes, whole cake weights, custom cake enquiries, and order checkout.',
};

export const CONTACT_CONTENT = {
  eyebrow: 'General Enquiries',
  heading: "Let's Talk About Something Delicious",
  subtitle:
    "Have a question about our products, custom cakes or pre-orders? We'd love to hear from you.",
  inquiryTopics: [
    'General Product Enquiry',
    'Custom Cake Enquiry',
    'Pre-order Enquiry',
    'Pickup and Delivery Enquiry',
  ],
  demoNote: 'Enquiries are recorded locally in your browser.',
  submitLabel: 'Submit Enquiry',
};

export const FOOTER_CONTENT = {
  eyebrow: 'Modern Artisan Home Bakery',
  menuColumnTitle: 'Menu',
  menuLinks: [
    { label: 'Bestsellers', href: '#bestsellers' },
    { label: 'Indulgent Line', href: '#indulgent' },
    { label: 'Wholesome Line', href: '#wholesome' },
    { label: 'Custom Cakes', href: '#custom-cakes' },
    { label: 'Full Catalogue', href: '#menu' },
  ],
  bakehouseColumnTitle: 'Project',
  bakehouseLinks: [
    { label: 'About Concept', href: '#about' },
    { label: 'Moodboard Gallery', href: '#gallery' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Enquiries', href: '#contact' },
  ],
  contactColumnTitle: 'Placeholders',
  copyrightText: 'Crumb Theory. Academic project bakery storefront.',
};
