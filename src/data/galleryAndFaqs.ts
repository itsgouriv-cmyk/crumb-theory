import type { FaqItem, GalleryItem } from '../types/bakery';
import { BAKERY_INFO, formatCurrency, IMAGE_ASSETS } from './siteContent';

/**
 * ============================================================================
 * CRUMB THEORY — GALLERY, CONCEPT HIGHLIGHTS & FAQ CONTENT
 * ============================================================================
 */

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-cookie-pull',
    title: 'Artisan Cookie Textures',
    caption:
      'Moodboard reference for soft-centered cookies while final product photography is prepared.',
    collection: 'indulgent',
    image: '/images/gallery/gallery-cookies.jpg',
    fallbackImage: IMAGE_ASSETS.cookiePullPortrait,
    aspectClass: 'md:col-span-5 md:row-span-2 aspect-[3/4] md:aspect-auto',
  },
  {
    id: 'gal-wholesome-table',
    title: 'Wholesome Everyday Spread',
    caption:
      'Visual direction for banana bread slices, overnight oats, granola packs, and energy bites.',
    collection: 'wholesome',
    image: '/images/gallery/gallery-wholesome-spread.jpg',
    fallbackImage: IMAGE_ASSETS.wholesomeOverheadSpread,
    aspectClass: 'md:col-span-7 aspect-[16/9]',
  },
  {
    id: 'gal-brownie-stack',
    title: 'Fudge Brownie Study',
    caption: 'Rich cocoa crumb and glossy crust baked in small batches.',
    collection: 'indulgent',
    image: '/images/gallery/gallery-brownies.jpg',
    fallbackImage: IMAGE_ASSETS.brownieStackPortrait,
    aspectClass: 'md:col-span-7 aspect-[16/9]',
  },
  {
    id: 'gal-celebration-cake',
    title: 'Celebration Cake Styling',
    caption: 'Editorial tiered cake inspiration for quotation-based custom orders.',
    collection: 'indulgent',
    image: '/images/gallery/gallery-celebration-cake.jpg',
    fallbackImage: IMAGE_ASSETS.celebrationCakePortrait,
    aspectClass: 'md:col-span-5 aspect-[4/3]',
  },
  {
    id: 'gal-granola-bites',
    title: 'Granola & Bites',
    caption: 'Pantry staple moodboard highlighting natural textures and stoneware styling.',
    collection: 'wholesome',
    image: '/images/gallery/gallery-granola-bites.jpg',
    fallbackImage: IMAGE_ASSETS.granolaAndBites,
    aspectClass: 'md:col-span-7 aspect-[16/9]',
  },
];

export const CONCEPT_PILLARS = [
  {
    id: 'pillar-1',
    title: 'Indulgent Craft',
    quote:
      'Four dedicated Indulgent categories—single brownies, cookies, weight-based whole cakes from 0.5 kg to 2 kg, and cupcakes & muffins.',
    tag: 'Brownies · Cookies · Cakes · Cupcakes & Muffins',
  },
  {
    id: 'pillar-2',
    title: 'Wholesome Convenience',
    quote:
      'Individual protein bars, overnight oat serving jars, sliced banana bread, 100g granola packs, and single-piece energy bites built for everyday routines.',
    tag: 'Protein Bars · Oats & Oatmeal · Banana Bread · Granola · Energy Bites',
  },
  {
    id: 'pillar-3',
    title: 'Quotation-Based Custom Cakes',
    quote:
      'Dedicated pre-order enquiry workflow supporting occasion details, size, flavour, filling, budget, and multiple inspiration image previews prior to confirmation.',
    tag: 'Custom Designs · Multi-Image Preview · Enquiry Only',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-collections',
    question: 'What is the difference between the Indulgent and Wholesome collections?',
    answer:
      'Our Indulgent collection brings together rich treats including brownies, cookies, cupcakes, muffins, and layered whole cakes. Our Wholesome collection focuses on convenient everyday bakes—protein bars, overnight oat jars, sliced banana bread, 100g granola packs, and energy bites.',
  },
  {
    id: 'faq-individual-ordering',
    question: 'Can I order individual items instead of fixed packs?',
    answer:
      'Yes. Our brownies, cookies, cupcakes, muffins, protein bars, overnight oat jars, banana bread slices, 100g granola packs, and energy bites are all available individually, so you can mix and match the exact flavours and quantities you would like in your bag.',
  },
  {
    id: 'faq-cake-sizes',
    question: 'What whole cake sizes can I choose from?',
    answer:
      'All seven flavours in our Cakes menu—Classic Chocolate, Belgian Chocolate, Red Velvet, Vanilla Berry, Black Forest, Coffee Mocha, and Tiramisu—can be ordered in 0.5 kg, 1 kg, 1.5 kg, and 2 kg weights. Simply select your preferred size on the cake card or product view before adding it to your bag.',
  },
  {
    id: 'faq-custom-cakes',
    question: 'How do custom cake enquiries and pre-orders work?',
    answer:
      'Use the Custom Cakes form to share your occasion, preferred weight, flavour, filling, requested date, design notes, and any inspiration images. Submitting the form prepares an enquiry preview rather than an instant order—every request is reviewed for design feasibility, date availability, and final pricing before a quotation and confirmation are provided.',
  },
  {
    id: 'faq-fulfilment',
    question: 'How do pickup and local delivery options work?',
    answer: `At checkout, you can select local pickup (free) or local delivery (${formatCurrency(BAKERY_INFO.deliveryFee)}, or complimentary on orders of ${formatCurrency(BAKERY_INFO.freeDeliveryThreshold)} and above) alongside your preferred collection window.`,
  },
  {
    id: 'faq-ingredients',
    question: 'Where can I check ingredient or dietary information?',
    answer:
      'Detailed ingredient breakdowns and allergen notes are not listed online for every bake yet. If you have specific dietary preferences or allergy questions, please mention them in your order notes or reach out through the enquiry form before placing your order.',
  },
  {
    id: 'faq-bag-checkout',
    question: 'How do the shopping bag and checkout preview work?',
    answer:
      'You can add bakes to your bag while browsing, adjust quantities or whole cake weights anytime, and proceed to checkout to review an itemised order summary with your pickup or delivery details. Online payments are not processed on the website, and completing checkout creates a local order summary preview rather than automatically transmitting an order.',
  },
];
