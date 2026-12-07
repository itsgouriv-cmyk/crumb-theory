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
  {
    id: 'brownie-classic-chocolate-fudge',
    name: 'Classic Chocolate Fudge',
    collection: 'indulgent',
    category: 'Brownies',
    price: 119,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Rich chocolate fudge brownie baked for a soft center and crisp top. Editable placeholder description.',
    fullDescription:
      'Classic Chocolate Fudge brownie prepared in small batches as part of our Indulgent menu. Update this description once final recipe notes and allergen details are confirmed.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
   image: '/src/assets/images/classic_chocolate_fudge_brownie_1796640912256.jpg',
    featured: true,
    tag: 'Signature',
  },
  {
    id: 'brownie-double-chocolate',
    name: 'Double Chocolate',
    collection: 'indulgent',
    category: 'Brownies',
    price: 129,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Double-cocoa brownie finished with chocolate chunks. Editable placeholder description.',
    fullDescription:
      'Double Chocolate brownie layered with rich chocolate notes in a single-serve square. Replace this placeholder text with final kitchen tasting notes.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/brownies/double-chocolate-brownie.jpg',
  },
  {
    id: 'brownie-walnut',
    name: 'Walnut Brownie',
    collection: 'indulgent',
    category: 'Brownies',
    price: 139,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Fudge brownie paired with walnut pieces for subtle crunch. Editable placeholder description.',
    fullDescription:
      'Walnut Brownie balancing dense chocolate crumb with toasted walnut texture. Customise description and allergen notices here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe & nut allergen details.',
    image: '/images/products/brownies/walnut-brownie.jpg',
  },
  {
    id: 'brownie-red-velvet',
    name: 'Red Velvet Brownie',
    collection: 'indulgent',
    category: 'Brownies',
    price: 139,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Velvety cocoa-crimson brownie square with a rich finish. Editable placeholder description.',
    fullDescription:
      'Red Velvet Brownie offering a tender bite and classic red velvet look. Replace with final kitchen notes when ready.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/brownies/red-velvet-brownie.jpg',
  },
  {
    id: 'brownie-salted-caramel',
    name: 'Salted Caramel Brownie',
    collection: 'indulgent',
    category: 'Brownies',
    price: 149,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Chocolate brownie swirled with salted caramel notes. Editable placeholder description.',
    fullDescription:
      'Salted Caramel Brownie combining dark chocolate richness with sweet-salty caramel ribbons. Update full product notes here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/brownies/salted-caramel-brownie.jpg',
  },

  // ==========================================================================
  // INDULGENT — B. COOKIES (Sold individually)
  // ==========================================================================
  {
    id: 'cookie-classic-chocolate-chip',
    name: 'Classic Chocolate Chip',
    collection: 'indulgent',
    category: 'Cookies',
    price: 79,
    servingNote: 'Sold individually (1 cookie)',
    shortDescription:
      'Golden-edged bakery cookie studded with chocolate chips. Editable placeholder description.',
    fullDescription:
      'Classic Chocolate Chip cookie baked soft in the center and crisp along the rim. Replace this placeholder text with your confirmed recipe notes.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cookies/classic-chocolate-chip.jpg',
  },
  {
    id: 'cookie-double-chocolate-chunk',
    name: 'Double Chocolate Chunk',
    collection: 'indulgent',
    category: 'Cookies',
    price: 89,
    servingNote: 'Sold individually (1 cookie)',
    shortDescription:
      'Cocoa cookie packed with chocolate chunks for deep cocoa flavour. Editable placeholder description.',
    fullDescription:
      'Double Chocolate Chunk cookie crafted for chocolate lovers looking for a soft, chunky bake. Edit full description in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cookies/double-chocolate-chunk.jpg',
    featured: true,
    tag: 'Popular',
  },
  {
    id: 'cookie-white-chocolate-macadamia',
    name: 'White Chocolate Macadamia',
    collection: 'indulgent',
    category: 'Cookies',
    price: 109,
    servingNote: 'Sold individually (1 cookie)',
    shortDescription:
      'Buttery cookie pairing creamy white chocolate with macadamia nuts. Editable placeholder description.',
    fullDescription:
      'White Chocolate Macadamia cookie balancing sweet white chocolate pockets and crisp nuts. Confirm final tree-nut and dairy notes here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe & nut allergen details.',
    image: '/images/products/cookies/white-chocolate-macadamia.jpg',
  },
  {
    id: 'cookie-nutella-stuffed',
    name: 'Nutella Stuffed',
    collection: 'indulgent',
    category: 'Cookies',
    price: 109,
    servingNote: 'Sold individually (1 cookie)',
    shortDescription:
      'Thick bakery cookie filled with a rich hazelnut-chocolate center. Editable placeholder description.',
    fullDescription:
      'Nutella Stuffed cookie baked to keep a soft hazelnut-chocolate core inside a golden shell. Update full description and allergen details here.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe & hazelnut notes.',
    image: '/images/products/cookies/nutella-stuffed.jpg',
  },
  {
    id: 'cookie-brookies',
    name: 'Brookies',
    collection: 'indulgent',
    category: 'Cookies',
    price: 99,
    servingNote: 'Sold individually (1 piece)',
    shortDescription:
      'Brownie-meets-cookie bake combining fudge depth and chewy cookie edges. Editable placeholder description.',
    fullDescription:
      'Brookies bring together two Indulgent favourites in a single hand-held treat. Replace this placeholder text with confirmed kitchen details.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cookies/brookies.jpg',
  },
  {
    id: 'cookie-salted-caramel',
    name: 'Salted Caramel Cookies',
    collection: 'indulgent',
    category: 'Cookies',
    price: 99,
    servingNote: 'Sold individually (1 cookie)',
    shortDescription:
      'Chewy bakery cookie accented with sweet-salty caramel notes. Editable placeholder description.',
    fullDescription:
      'Salted Caramel Cookies baked for a warm, caramelised finish. Edit full product notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cookies/salted-caramel-cookies.jpg',
  },

  // ==========================================================================
  // INDULGENT — C. CAKES (Whole cakes with selectable weight options)
  // ==========================================================================
  {
    id: 'cake-classic-chocolate',
    name: 'Classic Chocolate Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 599,
    sizeOptions: [
      { weight: '0.5 kg', price: 599 },
      { weight: '1 kg', price: 1099 },
      { weight: '1.5 kg', price: 1599 },
      { weight: '2 kg', price: 2099 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Timeless layered chocolate sponge finished with smooth chocolate frosting. Editable placeholder description.',
    fullDescription:
      'Classic Chocolate Cake available across four whole-cake weights (0.5 kg, 1 kg, 1.5 kg, and 2 kg). Select your preferred weight before adding to your bag.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm sponge, frosting & allergen details.',
    image: '/images/products/cakes/classic-chocolate-cake.jpg',
    featured: true,
    tag: 'Whole Cake',
  },
  {
    id: 'cake-belgian-chocolate',
    name: 'Belgian Chocolate Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 699,
    sizeOptions: [
      { weight: '0.5 kg', price: 699 },
      { weight: '1 kg', price: 1299 },
      { weight: '1.5 kg', price: 1899 },
      { weight: '2 kg', price: 2499 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Deep chocolate celebration cake crafted for an intense cocoa finish. Editable placeholder description.',
    fullDescription:
      'Belgian Chocolate Cake designed for birthdays and milestone dinners. Choose between 0.5 kg, 1 kg, 1.5 kg, and 2 kg sizes.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final couverture & recipe details.',
    image: '/images/products/cakes/belgian-chocolate-cake.jpg',
  },
  {
    id: 'cake-red-velvet',
    name: 'Red Velvet Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 649,
    sizeOptions: [
      { weight: '0.5 kg', price: 649 },
      { weight: '1 kg', price: 1199 },
      { weight: '1.5 kg', price: 1749 },
      { weight: '2 kg', price: 2299 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Soft crimson-cocoa sponge layered with creamy frosting. Editable placeholder description.',
    fullDescription:
      'Red Velvet Cake offered in four selectable whole-cake weights. Update frosting and sponge notes here once finalised.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cakes/red-velvet-cake.jpg',
  },
  {
    id: 'cake-vanilla-berry',
    name: 'Vanilla Berry Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 649,
    sizeOptions: [
      { weight: '0.5 kg', price: 649 },
      { weight: '1 kg', price: 1199 },
      { weight: '1.5 kg', price: 1749 },
      { weight: '2 kg', price: 2299 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Light vanilla sponge paired with bright berry notes and cream. Editable placeholder description.',
    fullDescription:
      'Vanilla Berry Cake crafted for daytime celebrations and family gatherings. Available in 0.5 kg, 1 kg, 1.5 kg, and 2 kg weights.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm seasonal berry & sponge details.',
    image: '/images/products/cakes/vanilla-berry-cake.jpg',
  },
  {
    id: 'cake-black-forest',
    name: 'Black Forest Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 599,
    sizeOptions: [
      { weight: '0.5 kg', price: 599 },
      { weight: '1 kg', price: 1099 },
      { weight: '1.5 kg', price: 1599 },
      { weight: '2 kg', price: 2099 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Chocolate layers paired with cherry and whipped cream inspiration. Editable placeholder description.',
    fullDescription:
      'Black Forest Cake available in four standard weights from 0.5 kg to 2 kg. Update final cherry filling notes when ready.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cakes/black-forest-cake.jpg',
  },
  {
    id: 'cake-coffee-mocha',
    name: 'Coffee Mocha Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 649,
    sizeOptions: [
      { weight: '0.5 kg', price: 649 },
      { weight: '1 kg', price: 1199 },
      { weight: '1.5 kg', price: 1749 },
      { weight: '2 kg', price: 2299 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Chocolate sponge infused with roasted coffee mocha notes. Editable placeholder description.',
    fullDescription:
      'Coffee Mocha Cake balanced for coffee and chocolate fans alike, offered in 0.5 kg, 1 kg, 1.5 kg, and 2 kg options.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm coffee & chocolate details.',
    image: '/images/products/cakes/coffee-mocha-cake.jpg',
  },
  {
    id: 'cake-tiramisu',
    name: 'Tiramisu Cake',
    collection: 'indulgent',
    category: 'Cakes',
    price: 699,
    sizeOptions: [
      { weight: '0.5 kg', price: 699 },
      { weight: '1 kg', price: 1299 },
      { weight: '1.5 kg', price: 1899 },
      { weight: '2 kg', price: 2499 },
    ],
    servingNote: 'Whole cake · Select 0.5 kg – 2 kg',
    shortDescription:
      'Espresso-kissed layered cake inspired by classic tiramisu. Editable placeholder description.',
    fullDescription:
      'Tiramisu Cake layered with coffee notes and creamy frosting across four whole-cake weights. Replace placeholder text with final kitchen details.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cakes/tiramisu-cake.jpg',
  },

  // ==========================================================================
  // INDULGENT — D. CUPCAKES & MUFFINS (Sold individually)
  // ==========================================================================
  {
    id: 'cupcake-chocolate',
    name: 'Chocolate Cupcake',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Cupcakes',
    price: 79,
    servingNote: 'Cupcake · Sold individually (1 piece)',
    shortDescription:
      'Single-serve chocolate cupcake topped with smooth frosting. Editable placeholder description.',
    fullDescription:
      'Chocolate Cupcake baked in individual portions for quick treats or custom assortments. Edit full notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/chocolate-cupcake.jpg',
  },
  {
    id: 'cupcake-red-velvet',
    name: 'Red Velvet Cupcake',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Cupcakes',
    price: 89,
    servingNote: 'Cupcake · Sold individually (1 piece)',
    shortDescription:
      'Tender red velvet cupcake finished with classic swirl frosting. Editable placeholder description.',
    fullDescription:
      'Red Velvet Cupcake sold individually. Replace this placeholder description with confirmed frosting and sponge details.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/red-velvet-cupcake.jpg',
  },
  {
    id: 'cupcake-vanilla',
    name: 'Vanilla Cupcake',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Cupcakes',
    price: 69,
    servingNote: 'Cupcake · Sold individually (1 piece)',
    shortDescription:
      'Soft vanilla crumb crowned with light buttercream. Editable placeholder description.',
    fullDescription:
      'Vanilla Cupcake crafted as an approachable classic for kids and adults alike. Sold individually.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cupcakes-muffins/vanilla-cupcake.jpg',
  },
  {
    id: 'cupcake-biscoff',
    name: 'Biscoff Cupcake',
    collection: 'indulgent',
    category: 'Cupcakes & Muffins',
    subGroup: 'Cupcakes',
    price: 99,
    servingNote: 'Cupcake · Sold individually (1 piece)',
    shortDescription:
      'Spiced caramelised biscuit cupcake topped with Biscoff-inspired finish. Editable placeholder description.',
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
      'Domed chocolate bakery muffin suited for coffee breaks. Editable placeholder description.',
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
      'Soft golden muffin studded with sweet-tart blueberries. Editable placeholder description.',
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
      'Moist banana muffin folded with chocolate chips. Editable placeholder description.',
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
      'Rich cocoa muffin loaded with extra chocolate chips. Editable placeholder description.',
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
      'Single-serve bar combining chocolate and peanut butter flavours. Editable placeholder description.',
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
      'Single-serve bar pairing roasted almond notes with chocolate. Editable placeholder description.',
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
      'Fruit-and-nut bar featuring dates and mixed nuts. Editable placeholder description.',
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
      'Coffee-accented single-serve bar for morning or afternoon routines. Editable placeholder description.',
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
      'Single-serve bar bringing together coconut and chocolate. Editable placeholder description.',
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
      'Ready-to-enjoy chilled overnight oats in a single-serving jar. Editable placeholder description.',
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
      'Cocoa-infused overnight oats served in an individual jar. Editable placeholder description.',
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
      'Creamy peanut butter overnight oats in a ready-to-eat jar. Editable placeholder description.',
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
      'Chilled overnight oats finished with bright berry notes. Editable placeholder description.',
    fullDescription:
      'Berry Overnight Oats served in an individual jar for fresh, grab-and-go mornings. Replace placeholder copy when ready.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm seasonal berry & base details.',
    image: '/images/products/oats-oatmeal/berry-overnight-oats.jpg',
  },

  // ==========================================================================
  // WHOLESOME — C. BANANA BREAD (Individual slices)
  // ==========================================================================
  {
    id: 'banana-classic-slice',
    name: 'Classic Banana Bread',
    collection: 'wholesome',
    category: 'Banana Bread',
    price: 79,
    servingNote: 'Individual slice (1 slice)',
    shortDescription:
      'Soft, fragrant banana bread cut into generous single slices. Editable placeholder description.',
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
      'Moist banana bread studded with walnut pieces, sold by the slice. Editable placeholder description.',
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
      'Sliced banana bread folded with chocolate chips. Editable placeholder description.',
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
      'Crisp baked granola clusters lightly sweetened with honey notes in a 100g pack. Editable placeholder description.',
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
      'Cocoa-toasted granola clusters in an individual 100g pack. Editable placeholder description.',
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
      'Crunchy granola accented with almonds and tart cranberries (100g pack). Editable placeholder description.',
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
      'Roasted peanut butter granola clusters in an individual 100g pack. Editable placeholder description.',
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
      'Single-bite oat and peanut butter snack ball. Editable placeholder description.',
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
      'Individual chocolate-and-date bite for quick everyday snacking. Editable placeholder description.',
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
      'Single-serve coconut and almond snack bite. Editable placeholder description.',
    fullDescription:
      'Coconut Almond Bites combining subtle coconut and almond texture in one bite-sized piece. Sold individually.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm almond allergen & recipe details.',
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
      'Individual cocoa and walnut bite for busy schedules. Editable placeholder description.',
    fullDescription:
      'Cocoa & Walnut Bites sold individually. Update final ingredient and allergen notes in src/data/products.ts.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm walnut allergen & recipe details.',
    image: '/images/products/energy-bites/cocoa-walnut-bites.jpg',
  },
];
