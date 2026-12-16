export type PageRoute =
  | 'home'
  | 'shop'
  | 'accessories'
  | 'about'
  | 'order'
  | 'contact'
  | 'product';

export type WigCategory =
  | 'Straight'
  | 'Wavy'
  | 'Curly'
  | 'Bob & Pixie'
  | 'Colored';

export interface WigProduct {
  id: string;
  slug: string;
  name: string;
  category: WigCategory;
  basePrice: number;
  defaultLength: number;
  availableLengths: number[];
  defaultDensity: string;
  availableDensities: string[];
  laceType: string;
  tag?: 'Best Seller' | 'Popular' | 'New' | 'Premium';
  rating: number;
  reviewCount: number;
  image: string;
  shortNote: string;
  description: string;
  highlights: string[];
}

export interface AccessoryProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  description: string;
  stepNumber: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  kind: 'wig' | 'accessory' | 'bundle';
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  meta: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'Pay on Delivery' | 'Bank Transfer';
  notes: string;
  items: CartItem[];
  deliveryFee: number;
  total: number;
}
