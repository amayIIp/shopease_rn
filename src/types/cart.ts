import { Product } from './product';

export interface CartItem {
  id: number;
  quantity: number;
  products?: Product; // Backend joins products
}

export interface SaveForLaterItem {
  id: number;
  saved_at: string;
  product: Product;
}
