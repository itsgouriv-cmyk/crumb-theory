import type { Product, ProductCategory } from '../types/bakery';

/**
 * ============================================================================
 * CRUMB THEORY — COMPLETE PRODUCT CATALOGUE (EDITABLE)
 * ============================================================================
 * • Prices are in Indian Rupees (INR / ₹).
 * • Each product has a dedicated placeholder image path under /images/products/...
 *   Place your final JPG files in public/images/products/... using these exact
 *   paths, or update any `image` path below when uploading photographs.
 * • Placeholder descriptions avoid unverified nutritional or ingredient claims.
 */

export const INDULGENT_CATEGORIES: ProductCategory[] = [
  'Brownies',
  'Cookies',
  'Cakes',
  'Cupcakes & Muffins',
];

export const WHOLESOME_CATEGORIES: ProductCategory[] = [
  'Protein Bars',
  'Oats & Oatmeal',
  'Banana Bread',
  'Granola',
  'Energy Bites',
];

export const PRODUCTS: Product[] = [
  // ==========================================================================
  // INDULGENT — A. BROWNIES (Sold individually)
  // ==========================================================================
  ```tsx
    id: 'cupcake-biscoff',
    name: 'Biscoff Cupcake',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Cupcakes',
    price: 99,
    servingNote: 'Cupcake · Sold individually (1 piece)',
    shortDescription:
      'Spiced caramelised biscuit cupcake topped with Biscoff-inspired finish.',
    fullDescription:
      'Biscoff Cupcake featuring warm spiced biscuit notes in an individual serving. Update final topping details here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/biscoff-cupcake.jpg',
  },
  {
    id: 'muffin-chocolate',
    name: 'Chocolate Muffin',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Muffins',
    price: 79,
    servingNote: 'Muffin · Sold individually (1 piece)',
    shortDescription:
      'Domed chocolate bakery muffin suited for coffee breaks.',
    fullDescription:
      'Chocolate Muffin baked individually with a tender crumb. Replace placeholder notes with final kitchen details.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/chocolate-muffin.jpg',
  },
  {
    id: 'muffin-blueberry',
    name: 'Blueberry Muffin',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Muffins',
    price: 89,
    servingNote: 'Muffin · Sold individually (1 piece)',
    shortDescription:
      'Soft golden muffin studded with sweet-tart blueberries.',
    fullDescription:
      'Blueberry Muffin sold individually—great for morning pairings or afternoon snacks.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/blueberry-muffin.jpg',
  },
  {
    id: 'muffin-banana-chocolate-chip',
    name: 'Banana Chocolate Chip Muffin',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Muffins',
    price: 79,
    servingNote: 'Muffin · Sold individually (1 piece)',
    shortDescription:
      'Moist banana muffin folded with chocolate chips.',
    fullDescription:
      'Banana Chocolate Chip Muffin combining ripe banana flavour with pockets of melted chocolate. Sold individually.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/banana-chocolate-chip-muffin.jpg',
  },
  {
    id: 'muffin-double-chocolate',
    name: 'Double Chocolate Muffin',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Muffins',
    price: 89,
    servingNote: 'Muffin · Sold individually (1 piece)',
    shortDescription:
      'Rich cocoa muffin loaded with extra chocolate chips.',
    fullDescription:
      'Double Chocolate Muffin baked for an extra-chocolatey single-serve treat. Edit final notes here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/double-chocolate-muffin.jpg',
  },

  // ==========================================================================
  // WHOLESOME — A. PROTEIN BARS (Sold individually; no invented nutrition claims)
  // ==========================================================================
  {
    id: 'bar-chocolate-peanut-butter',
    name: 'Chocolate Peanut Butter',
    collection: 'wholesome',
    category: 'Protein Bars',
    price: 109,
    servingNote: 'Sold individually (1 bar)',
    shortDescription:
      'Single-serve bar combining chocolate and peanut butter flavours.',
    fullDescription:
      'Chocolate Peanut Butter bar crafted for convenient snacking. Replace this placeholder description once confirmed ingredient notes and allergen details are finalised.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm peanut & nutrition details before launch.',
    image: '/images/products/protein-bars/chocolate-peanut-butter.jpg',
  },
  {
    id: 'bar-almond-chocolate',
    name: 'Almond Chocolate',
    collection: 'wholesome',
    category: 'Protein Bars',
    price: 119,
    servingNote: 'Sold individually (1 bar)',
    shortDescription:
      'Single-serve bar pairing roasted almond notes with chocolate.',
    fullDescription:
      'Almond Chocolate bar portioned for workdays, campus bags, and post-activity snacks. Edit full description in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm almond & recipe details before launch.',
    image: '/images/products/protein-bars/almond-chocolate.jpg',
  },
  {
    id: 'bar-dates-and-nuts',
    name: 'Dates & Nuts',
    collection: 'wholesome',
    category: 'Protein Bars',
    price: 99,
    servingNote: 'Sold individually (1 bar)',
    shortDescription:
      'Fruit-and-nut bar featuring dates and mixed nuts.',
    fullDescription:
      'Dates & Nuts bar offering an approachable, everyday bar option sold individually. Update confirmed ingredients here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm tree-nut & recipe details before launch.',
    image: '/images/products/protein-bars/dates-and-nuts.jpg',
  },
  {
    id: 'bar-coffee-protein',
    name: 'Coffee Protein Bar',
    collection: 'wholesome',
    category: 'Protein Bars',
    price: 109,
    servingNote: 'Sold individually (1 bar)',
    shortDescription:
      'Coffee-accented single-serve bar for morning or afternoon routines.',
    fullDescription:
      'Coffee Protein Bar suited for busy schedules and mid-day coffee breaks. Replace placeholder copy with confirmed recipe notes.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/protein-bars/coffee-protein-bar.jpg',
  },
  {
    id: 'bar-coconut-chocolate',
    name: 'Coconut Chocolate',
    collection: 'wholesome',
    category: 'Protein Bars',
    price: 109,
    servingNote: 'Sold individually (1 bar)',
    shortDescription:
      'Single-serve bar bringing together coconut and chocolate.',
    fullDescription:
      'Coconut Chocolate bar sold individually. Update this description once final ingredient lists are confirmed.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/protein-bars/coconut-chocolate.jpg',
  },

  // ==========================================================================
  // WHOLESOME — B. OATS & OATMEAL (Individual serving jars)
  // ==========================================================================
  {
    id: 'oats-classic-overnight',
    name: 'Classic Overnight Oats',
    collection: 'wholesome',
    category: 'Oats & Oatmeal',
    price: 129,
    servingNote: 'Individual serving jar',
    shortDescription:
      'Ready-to-enjoy chilled overnight oats in a single-serving jar.',
    fullDescription:
      'Classic Overnight Oats packed in an individual serving jar for easy weekday breakfasts. Update exact toppings and base notes here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm milk/base & topping details.',
    image: '/images/products/oats-oatmeal/classic-overnight-oats.jpg',
  },
  {
    id: 'oats-chocolate-overnight',
    name: 'Chocolate Overnight Oats',
    collection: 'wholesome',
    category: 'Oats & Oatmeal',
    price: 139,
    servingNote: 'Individual serving jar',
    shortDescription:
      'Cocoa-infused overnight oats served in an individual jar.',
    fullDescription:
      'Chocolate Overnight Oats balancing morning convenience with gentle cocoa flavour. Edit full product notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/oats-oatmeal/chocolate-overnight-oats.jpg',
  },
  {
    id: 'oats-peanut-butter-overnight',
    name: 'Peanut Butter Overnight Oats',
    collection: 'wholesome',
    category: 'Oats & Oatmeal',
    price: 149,
    servingNote: 'Individual serving jar',
    shortDescription:
      'Creamy peanut butter overnight oats in a ready-to-eat jar.',
    fullDescription:
      'Peanut Butter Overnight Oats portioned in an individual serving jar. Update allergen and topping details once confirmed.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm peanut & base details before launch.',
    image: '/images/products/oats-oatmeal/peanut-butter-overnight-oats.jpg',
  },
  {
    id: 'oats-berry-overnight',
    name: 'Berry Overnight Oats',
    collection: 'wholesome',
    category: 'Oats & Oatmeal',
    price: 149,
    servingNote: 'Individual serving jar',
    shortDescription:
      'Chilled overnight oats finished with bright berry notes.',
    fullDescription:
      'Berry Overnight Oats served in an individual jar for fresh, grab-and-go mornings. Replace placeholder copy when ready.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm seasonal berry & base details.',
    image: '/images/products/oats-oatmeal/berry-overnight-oats.jpg',
  },
    {
    id: 'banana-classic-slice',
    name: 'Classic Banana Bread',
    collection: 'wholesome',
    category: 'Banana Bread',
    price: 79,
    servingNote: 'Individual slice (1 slice)',
    shortDescription:
      'Soft, fragrant banana bread cut into generous single slices.',
    fullDescription:
      'Classic Banana Bread sold as individual slices—ideal alongside morning tea or afternoon coffee. Customise recipe notes here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/banana-bread/classic-banana-bread.jpg',
  },
  {
    id: 'banana-walnut-slice',
    name: 'Banana Walnut Bread',
    collection: 'wholesome',
    category: 'Banana Bread',
    price: 99,
    servingNote: 'Individual slice (1 slice)',
    shortDescription:
      'Moist banana bread studded with walnut pieces, sold by the slice.',
    fullDescription:
      'Banana Walnut Bread pairing banana loaf warmth with toasted walnut crunch. Sold as individual slices.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm walnut allergen & recipe details.',
    image: '/images/products/banana-bread/banana-walnut-bread.jpg',
    featured: true,
    tag: 'Wholesome Pick',
  },
  {
    id: 'banana-choc-chip-slice',
    name: 'Chocolate Chip Banana Bread',
    collection: 'wholesome',
    category: 'Banana Bread',
    price: 89,
    servingNote: 'Individual slice (1 slice)',
    shortDescription:
      'Sliced banana bread folded with chocolate chips.',
    fullDescription:
      'Chocolate Chip Banana Bread offered in convenient individual slices for families and students. Edit full description here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/banana-bread/chocolate-chip-banana-bread.jpg',
  },

  // ==========================================================================
  // WHOLESOME — D. GRANOLA (Individual 100g packs)
  // ==========================================================================
  {
    id: 'granola-classic-honey',
    name: 'Classic Honey Granola',
    collection: 'wholesome',
    category: 'Granola',
    price: 99,
    servingNote: 'Individual 100g pack',
    shortDescription:
      'Crisp baked granola clusters lightly sweetened with honey notes in a 100g pack.',
    fullDescription:
      'Classic Honey Granola packed in handy 100g pouches for yogurt bowls, milk, or snacking. Update confirmed grain/seed details here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm honey, oat & seed details.',
    image: '/images/products/granola/classic-honey-granola.jpg',
  },
  {
    id: 'granola-chocolate',
    name: 'Chocolate Granola',
    collection: 'wholesome',
    category: 'Granola',
    price: 119,
    servingNote: 'Individual 100g pack',
    shortDescription:
      'Cocoa-toasted granola clusters in an individual 100g pack.',
    fullDescription:
      'Chocolate Granola combining crunchy clusters with cocoa flavour, sealed in a 100g pack. Edit full product notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/granola/chocolate-granola.jpg',
  },
  {
    id: 'granola-almond-cranberry',
    name: 'Almond & Cranberry Granola',
    collection: 'wholesome',
    category: 'Granola',
    price: 119,
    servingNote: 'Individual 100g pack',
    shortDescription:
      'Crunchy granola accented with almonds and tart cranberries (100g pack).',
    fullDescription:
      'Almond & Cranberry Granola pairing nutty crunch with dried cranberry bursts in an individual 100g pack.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm almond & fruit details before launch.',
    image: '/images/products/granola/almond-cranberry-granola.jpg',
  },
  {
    id: 'granola-peanut-butter',
    name: 'Peanut Butter Granola',
    collection: 'wholesome',
    category: 'Granola',
    price: 109,
    servingNote: 'Individual 100g pack',
    shortDescription:
      'Roasted peanut butter granola clusters in an individual 100g pack.',
    fullDescription:
      'Peanut Butter Granola packed in 100g single pouches for breakfasts or desk snacking. Update allergen details when confirmed.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm peanut & oat details before launch.',
    image: '/images/products/granola/peanut-butter-granola.jpg',
  },

  // ==========================================================================
  // WHOLESOME — E. ENERGY BITES (Sold individually)
  // ==========================================================================
  {
    id: 'bite-peanut-butter-oat',
    name: 'Peanut Butter Oat Bites',
    collection: 'wholesome',
    category: 'Energy Bites',
    price: 39,
    servingNote: 'Sold individually (1 bite)',
    shortDescription:
      'Single-bite oat and peanut butter snack ball.',
    fullDescription:
      'Peanut Butter Oat Bites rolled into convenient individual portions. Replace placeholder notes with confirmed kitchen details.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm peanut & oat details before launch.',
    image: '/images/products/energy-bites/peanut-butter-oat-bites.jpg',
  },
  {
    id: 'bite-chocolate-date',
    name: 'Chocolate Date Bites',
    collection: 'wholesome',
    category: 'Energy Bites',
    price: 39,
    servingNote: 'Sold individually (1 bite)',
    shortDescription:
      'Individual chocolate-and-date bite for quick everyday snacking.',
    fullDescription:
      'Chocolate Date Bites sold individually—easy to mix into lunchboxes or pair with afternoon tea.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/energy-bites/chocolate-date-bites.jpg',
  },
  {
    id: 'bite-coconut-almond',
    name: 'Coconut Almond Bites',
    collection: 'wholesome',
    category: 'Energy Bites',
    price: 45,
    servingNote: 'Sold individually (1 bite)',
    shortDescription:
      'Single-serve coconut and almond snack bite.',
    fullDescription:
      'Coconut Almond Bites combining subtle coconut and almond texture in one bite-sized piece. Sold individually.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm almond allergen & recipe details before launch.',
    image: '/images/products/energy-bites/coconut-almond-bites.jpg',
  },
  {
    id: 'bite-cocoa-walnut',
    name: 'Cocoa & Walnut Bites',
    collection: 'wholesome',
    category: 'Energy Bites',
    price: 45,
    servingNote: 'Sold individually (1 bite)',
    shortDescription:
      'Individual cocoa and walnut bite for busy schedules.',
    fullDescription:
      'Cocoa & Walnut Bites sold individually. Update final ingredient and allergen notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm walnut allergen & recipe details.',
    image: '/images/products/energy-bites/cocoa-walnut-bites.jpg',
  },
];
];
