export type ProductCategory = 'all' | 'ganji' | 'tshirt' | 'polo';

export interface ProductColor {
  id: string;
  nameBn: string;
  nameEn: string;
  hex: string;
  isDark?: boolean;
}

export interface Product {
  id: string;
  category: 'ganji' | 'tshirt' | 'polo';
  nameBn: string;
  nameEn: string;
  taglineBn: string;
  basePrice: number;
  originalPrice: number;
  gsm: number;
  fabricBn: string;
  image: string;
  colors: ProductColor[];
  sizes: ('M' | 'L' | 'XL' | 'XXL')[];
  featuresBn: string[];
}

export interface CartItem {
  id: string;
  productId: string;
  titleBn: string;
  category: 'ganji' | 'tshirt' | 'polo';
  selectedSize: string;
  selectedColor: ProductColor;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CustomerOrder {
  orderId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  deliveryZone: 'dhaka_inside' | 'dhaka_outside';
  paymentMethod: 'cod' | 'bkash' | 'nagad';
  notes: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  createdAt: string;
}
