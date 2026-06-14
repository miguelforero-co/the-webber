"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Grind, Size } from "./product";

export type CartItem = { grind: Grind; size: Size; qty: number };

type CartState = {
  items: CartItem[];
  open: boolean;
  add: (grind: Grind, size: Size) => void;
  remove: (index: number) => void;
  setQty: (index: number, qty: number) => void;
  setOpen: (open: boolean) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
  items: [],
  open: false,
  add: (grind, size) =>
    set((s) => {
      const i = s.items.findIndex((it) => it.grind === grind && it.size === size);
      const items =
        i >= 0
          ? s.items.map((it, j) => (j === i ? { ...it, qty: it.qty + 1 } : it))
          : [...s.items, { grind, size, qty: 1 }];
      return { items, open: true };
    }),
  remove: (index) => set((s) => ({ items: s.items.filter((_, j) => j !== index) })),
  setQty: (index, qty) =>
    set((s) => ({
      items: s.items
        .map((it, j) => (j === index ? { ...it, qty } : it))
        .filter((it) => it.qty > 0),
    })),
  setOpen: (open) => set({ open }),
      clear: () => set({ items: [], open: false }),
    }),
    {
      name: "lapepita-cart",
      partialize: (s) => ({ items: s.items }),
    }
  )
);
