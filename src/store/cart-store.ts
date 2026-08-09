"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  addItem: (productId: string, qty?: number, variantLabel?: string) => void;
  removeItem: (productId: string, variantLabel?: string) => void;
  updateQty: (productId: string, qty: number, variantLabel?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string | null) => void;
}

type CartKey = { productId: string; variantLabel?: string };

function sameItem(a: CartItem, b: CartKey) {
  return a.productId === b.productId && (a.variantLabel ?? "") === (b.variantLabel ?? "");
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      couponCode: null,
      addItem: (productId, qty = 1, variantLabel) =>
        set((state) => {
          const existing = state.items.find((i) => sameItem(i, { productId, variantLabel }));
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameItem(i, { productId, variantLabel })
                  ? { ...i, qty: Math.min(i.qty + qty, 99) }
                  : i,
              ),
            };
          }
          return { items: [...state.items, { productId, qty, variantLabel }] };
        }),
      removeItem: (productId, variantLabel) =>
        set((state) => ({
          items: state.items.filter((i) => !sameItem(i, { productId, variantLabel })),
        })),
      updateQty: (productId, qty, variantLabel) =>
        set((state) => ({
          items: state.items
            .map((i) => (sameItem(i, { productId, variantLabel }) ? { ...i, qty: Math.max(1, Math.min(qty, 99)) } : i))
            .filter((i) => i.qty > 0),
        })),
      clearCart: () => set({ items: [], couponCode: null }),
      applyCoupon: (couponCode) => set({ couponCode }),
    }),
    { name: "sultramart-cart" },
  ),
);
