import type { Product, ProductCategory } from '../types/bakery';

/**
 * ============================================================================
 * CRUMB THEORY — COMPLETE PRODUCT CATALOGUE
 * ============================================================================
 * • Prices are in Indian Rupees (INR / ₹).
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
      'Rich chocolate fudge brownie baked for a soft center and crisp top.',
    fullDescription:
      'Classic Chocolate Fudge brownie prepared in small batches as part of our Indulgent menu.',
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
      'Double-cocoa brownie finished with chocolate chunks.',
    fullDescription:
      'Double Chocolate brownie layered with rich chocolate notes in a single-serve square.',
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
      'Fudge brownie paired with walnut pieces for subtle crunch.',
    fullDescription:
      'Walnut Brownie balancing dense chocolate crumb with toasted walnut texture.',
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
      'Velvety cocoa-crimson brownie square with a rich finish.',
    fullDescription:
      'Red Velvet Brownie offering a tender bite and classic red velvet look.',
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
      'Chocolate brownie swirled with salted caramel notes.',
    fullDescription:
      'Salted Caramel Brownie combining dark chocolate richness with sweet-salty caramel ribbons.',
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
      'Golden-edged bakery cookie studded with chocolate chips.',
    fullDescription:
      'Classic Chocolate Chip cookie baked soft in the center and crisp along the rim.',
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
      'Cocoa cookie packed with chocolate chunks for deep cocoa flavour.',
    fullDescription:
      'Double Chocolate Chunk cookie crafted for chocolate lovers looking for a soft, chunky bake.',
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
      'Buttery cookie pairing creamy white chocolate with macadamia nuts.',
    fullDescription:
      'White Chocolate Macadamia cookie balancing sweet white chocolate pockets and crisp nuts.',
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
      'Thick bakery cookie filled with a rich hazelnut-chocolate center.',
    fullDescription:
      'Nutella Stuffed cookie baked to keep a soft hazelnut-chocolate core inside a golden shell.',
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
      'Brownie-meets-cookie bake combining fudge depth and chewy cookie edges.',
    fullDescription:
      'Brookies bring together two Indulgent favourites in a single hand-held treat.',
    ingredientsPlaceholder: 'Editable ingredient notes — confirm final recipe details before launch.',
    image: '/images/products/cookies/brookies.jpg',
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
    'Timeless layers of chocolate sponge finished with smooth, rich chocolate frosting.',
  fullDescription:
    'A classic celebration cake featuring soft chocolate sponge and a smooth chocolate frosting, available in four whole-cake sizes.',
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
    'A decadent chocolate cake with deep cocoa flavour and a luxurious finish.',
  fullDescription:
    'A rich Belgian chocolate celebration cake, perfect for birthdays and special occasions. Choose from four whole-cake sizes.',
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
    'Soft crimson cocoa sponge layered with smooth, creamy frosting.',
  fullDescription:
    'A signature red velvet cake with delicate cocoa notes and creamy layers, available in four whole-cake sizes.',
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
    'Light vanilla sponge paired with fresh berry flavours and delicate cream.',
  fullDescription:
    'A light and refreshing vanilla cake with bright berry notes, made for celebrations and family gatherings. Available in four sizes.',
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
    'Chocolate sponge layered with cherry flavours and soft whipped cream.',
  fullDescription:
    'A timeless combination of chocolate, cherry and cream, bringing together the classic flavours of a Black Forest cake in four sizes.',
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
    'Chocolate sponge infused with roasted coffee notes for a rich mocha finish.',
  fullDescription:
    'A balanced blend of chocolate and coffee flavours, created for those who love the combination of rich cocoa and roasted espresso notes.',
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
    'Espresso-kissed layers with a smooth, creamy finish inspired by classic tiramisu.',
  fullDescription:
    'Inspired by the Italian classic, this cake brings together delicate coffee flavours and creamy layers in four whole-cake sizes.',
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
    'A soft chocolate cupcake topped with smooth, rich frosting.',
  fullDescription:
    'A classic single-serve chocolate cupcake with a tender sponge and a smooth frosting finish.',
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
    'A tender red velvet cupcake finished with a classic swirl of frosting.',
  fullDescription:
    'A single-serve red velvet cupcake with delicate cocoa notes and a creamy frosting finish.',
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
    'Soft vanilla sponge topped with a light buttercream swirl.',
  fullDescription:
    'A simple, timeless vanilla cupcake with a soft crumb and delicate buttercream, sold individually.',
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
    'A spiced biscuit cupcake with a rich, caramelised Biscoff-inspired finish.',
  fullDescription:
    'An individual cupcake featuring warm caramelised biscuit flavours and a spiced finish.',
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
    'A soft, rich chocolate muffin perfect for a coffee break.',
  fullDescription:
    'A classic bakery-style chocolate muffin with a tender crumb, baked and sold individually.',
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
    'A soft golden muffin filled with sweet and tangy blueberries.',
  fullDescription:
    'A golden bakery-style muffin with bursts of blueberry flavour, ideal for breakfast or an afternoon snack.',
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
    'A moist banana muffin folded with generous chocolate chips.',
  fullDescription:
    'A comforting combination of ripe banana flavour and chocolate chips in a soft, individually baked muffin.',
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
    'A rich cocoa muffin packed with chocolate chips for an extra chocolatey bite.',
  fullDescription:
    'A deeply chocolatey bakery-style muffin combining cocoa flavour with chocolate chips in every bite.',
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
    'A satisfying combination of rich chocolate and creamy peanut butter.',
  fullDescription:
    'A convenient single-serve bar bringing together the familiar flavours of chocolate and peanut butter.',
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
    'A chocolate bar with the nutty flavour of roasted almonds.',
  fullDescription:
    'A single-serve bar pairing chocolate with roasted almond notes, suited to an everyday snack.',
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
    'A naturally inspired blend of dates and mixed nuts in a convenient bar.',
  fullDescription:
    'A simple fruit-and-nut bar featuring dates and mixed nuts, portioned for convenient everyday snacking.',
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
    'A coffee-flavoured bar for those who enjoy a roasted, aromatic taste.',
  fullDescription:
    'A convenient single-serve bar with coffee-inspired flavour, suitable for a mid-day snack.',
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
    'A delicious pairing of chocolate and coconut in a single-serve bar.',
  fullDescription:
    'A single-serve bar combining chocolate with the mellow flavour of coconut for a simple, convenient snack.',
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
    'Creamy, chilled overnight oats prepared in a convenient single-serving jar.',
  fullDescription:
    'A breakfast classic made with a creamy oat base and served chilled in an individual jar, ready to enjoy on busy mornings.',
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
    'Chilled overnight oats blended with rich cocoa for a chocolatey breakfast.',
  fullDescription:
    'A chocolate-inspired take on classic overnight oats, combining a creamy oat base with gentle cocoa flavour.',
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
    'Creamy overnight oats paired with the rich, nutty flavour of peanut butter.',
  fullDescription:
    'A satisfying combination of oats and peanut butter, prepared in an individual jar for a convenient breakfast.',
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
    'Refreshing chilled oats finished with bright, fruity berry flavours.',
  fullDescription:
    'A fresh take on overnight oats, combining a creamy oat base with the naturally sweet and tangy flavour of berries.',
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
    'Soft, moist banana bread with a naturally sweet and comforting flavour.',
  fullDescription:
    'A timeless banana bread with a soft crumb and delicate banana flavour, served in individual slices.',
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
    'Moist banana bread complemented by the crunch of toasted walnuts.',
  fullDescription:
    'A comforting banana loaf paired with crunchy walnut pieces, served as individual slices.',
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
    'Soft banana bread folded with chocolate chips in every slice.',
  fullDescription:
    'A delicious combination of classic banana bread and chocolate chips, served in convenient individual slices.',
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
    'Crisp, golden granola clusters lightly sweetened with honey.',
  fullDescription:
    'A classic granola blend with a delicate honey flavour and a satisfying crunch, packed in a convenient 100g pouch for breakfast or snacking.',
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
    'Crunchy baked granola clusters with a rich cocoa flavour.',
  fullDescription:
    'A chocolate-inspired granola combining crisp clusters with rich cocoa notes, packed in a convenient 100g pouch.',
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
    'Crunchy granola with roasted almond notes and tart cranberry pieces.',
  fullDescription:
    'A flavourful combination of crunchy granola, almonds and dried cranberries, packed in an individual 100g pouch.',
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
    'Golden granola clusters with the rich, nutty flavour of peanut butter.',
  fullDescription:
    'A crunchy granola blend featuring peanut butter flavour, packed in a convenient 100g pouch for breakfast or everyday snacking.',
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
    'A bite-sized blend of oats and rich, creamy peanut butter.',
  fullDescription:
    'A convenient bite-sized snack bringing together the familiar flavours of oats and peanut butter.',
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
    'A bite-sized combination of chocolate and naturally sweet dates.',
  fullDescription:
    'A simple chocolate and date combination shaped into individual bites, perfect alongside tea or as an everyday snack.',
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
    'A delicate blend of coconut and almonds in a bite-sized treat.',
  fullDescription:
    'A bite-sized combination of coconut and almonds, bringing together gentle coconut flavour and nutty texture.',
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
    'A rich cocoa bite complemented by the earthy crunch of walnuts.',
  fullDescription:
    'A bite-sized treat pairing cocoa flavour with walnuts for a rich taste and satisfying texture.',
  ingredientsPlaceholder: 'Editable ingredient notes — confirm walnut allergen & recipe details.',
  image: '/images/products/energy-bites/cocoa-walnut-bites.jpg',
},
];
