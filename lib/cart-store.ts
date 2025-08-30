import { create } from "zustand";
import { Product } from "@/types";

// Extend CartItem to include size
interface CartItem extends Product {
  quantity: number;
  size?: string;
}

// Modify addItem to accept Product with optional size
interface CartState {
  items: CartItem[];
  addItem: (product: Product & { size?: string }) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product) => {
    const items = get().items;

    const existingItem = items.find(
      (item) => item.id === product.id && item.size === product.size
    );

    if (existingItem) {
      const updatedItems = items.map((item) =>
        item.id === product.id && item.size === product.size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      set({ items: updatedItems });
    } else {
      set({ items: [...items, { ...product, quantity: 1 }] });
    }
  },
  removeItem: (id) => {
    const updatedItems = get().items.filter((item) => item.id !== id);
    set({ items: updatedItems });
  },
  clearCart: () => set({ items: [] }),
}));



