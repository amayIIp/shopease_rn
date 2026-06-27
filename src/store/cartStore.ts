import { create } from 'zustand';
import { CartItem } from '../types/cart';

interface CartState {
  items: CartItem[];
  setItems: (items: CartItem[]) => void;
  getTotals: () => { subtotal: number; itemCount: number };
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  setItems: (items) => set({ items }),
  getTotals: () => {
    const { items } = get();
    return items.reduce(
      (acc, item) => {
        acc.itemCount += item.quantity;
        acc.subtotal += (item.products?.price || 0) * item.quantity;
        return acc;
      },
      { subtotal: 0, itemCount: 0 }
    );
  },
}));
