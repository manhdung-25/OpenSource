export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: 'ao-thun' | 'ao-polo' | 'ao-so-mi' | 'ao-hoodie' | 'ao-khoac' | 'ao-sweater';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  secondaryImage: string;
  isNew?: boolean;
  isSale?: boolean;
  discountPercent?: number;
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[];
  colors: { name: string; hex: string }[];
  description: string;
  fabricInfo: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  slug: 'ao-thun' | 'ao-polo' | 'ao-so-mi' | 'ao-hoodie' | 'ao-khoac' | 'ao-sweater';
  image: string;
  itemCount: number;
  description: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  purchaseItem: string;
  date: string;
}

export interface FeaturePoint {
  id: string;
  iconName: string;
  title: string;
  description: string;
}
