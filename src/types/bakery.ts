export type CollectionType = 'indulgent' | 'wholesome';

export type IndulgentCategory =
  | 'Brownies'
  | 'Cookies'
  | 'Cakes'
  | 'Cupcakes & Muffins';

export type WholesomeCategory =
  | 'Protein Bars'
  | 'Oats & Oatmeal'
  | 'Banana Bread'
  | 'Granola'
  | 'Energy Bites';

export type ProductCategory = IndulgentCategory | WholesomeCategory;

export type CakeWeight = '0.5 kg' | '1 kg' | '1.5 kg' | '2 kg';

export interface CakeSizeOption {
  weight: CakeWeight;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  collection: CollectionType;
  category: ProductCategory;
  /** Standard unit price in INR. */
  price: number;
  /** Weight-based pricing for whole cakes. */
  sizeOptions?: CakeSizeOption[];
  /** Optional sub-group label (e.g., 'Cupcakes' or 'Muffins' inside Cupcakes & Muffins). */
  subGroup?: string;
  servingNote: string;
  shortDescription: string;
  fullDescription: string;
  ingredientsPlaceholder: string;
  image: string;
  fallbackImage?: string;
  featured?: boolean;
  tag?: string;
}

export interface CartItem {
  cartKey: string;
  product: Product;
  selectedSize?: string;
  unitPrice: number;
  quantity: number;
}

export type FulfilmentMethod = 'pickup' | 'delivery';

export interface CheckoutFormData {
  customerName: string;
  phone: string;
  fulfilment: FulfilmentMethod;
  deliveryAddress: string;
  deliveryNotes: string;
  preferredWindow: string;
  orderNotes: string;
}

export interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  details: CheckoutFormData;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  collection: CollectionType | 'assorted';
  image: string;
  fallbackImage?: string;
  aspectClass: string;
  imageFocus?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CustomCakeEnquiry {
  customerName: string;
  email: string;
  phone: string;
  occasion: string;
  requestedSize: string;
  preferredFlavour: string;
  preferredFilling: string;
  designDescription: string;
  requestedDate: string;
  approximateBudget: string;
  additionalInstructions: string;
  inspirationImages: { id: string; name: string; previewUrl: string }[];
}
