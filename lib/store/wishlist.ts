"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/lib/types";

interface WishlistState {
  items: Product[];
  isOpen: boolean;

  openWishlist: () => void;
  closeWishlist: () => void;
  toggleItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  isFavorited: (productId: string) => boolean;
  itemCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openWishlist: () => set({ isOpen: true }),
      closeWishlist: () => set({ isOpen: false }),

      toggleItem: (product) => {
        set((state) => {
          const exists = state.items.some((p) => p.id === product.id);
          if (exists) {
            return { items: state.items.filter((p) => p.id !== product.id) };
          }
          return { items: [...state.items, product], isOpen: true };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((p) => p.id !== productId),
        }));
      },

      isFavorited: (productId) => {
        return get().items.some((p) => p.id === productId);
      },

      itemCount: () => get().items.length,
    }),
    {
      name: "zippywall-wishlist",
      partialize: (state) => ({ items: state.items }),
      // Evita mismatch de hidratação: o servidor sempre renderiza com
      // items: [] (não tem acesso ao localStorage). Se reidratássemos
      // automaticamente, o cliente já nasceria com os itens salvos e o
      // HTML ficaria diferente do que o servidor mandou. Em vez disso,
      // pulamos a reidratação automática e disparamos ela manualmente
      // depois que o app já montou (ver Header.tsx).
      skipHydration: true,
    }
  )
);
