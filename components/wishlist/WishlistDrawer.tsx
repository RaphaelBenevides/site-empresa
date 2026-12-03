"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2, X } from "lucide-react";
import { useWishlistStore } from "@/lib/store/wishlist";
import { BuyButton } from "@/components/product/BuyButton";

export function WishlistDrawer() {
  const { items, isOpen, closeWishlist, removeItem } = useWishlistStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-ink/40" onClick={closeWishlist} aria-hidden />

      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-paper flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b hairline">
          <p className="font-display text-[19px]">
            Favoritos{" "}
            <span className="text-ink/40 text-[14px] font-sans">
              ({items.length} {items.length === 1 ? "item" : "itens"})
            </span>
          </p>
          <button onClick={closeWishlist} aria-label="Fechar favoritos">
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <Heart size={40} strokeWidth={1} className="text-ink/20" />
            <p className="text-ink/50 text-[14px]">
              Você ainda não favoritou nenhum produto.
            </p>
            <button
              onClick={closeWishlist}
              className="text-[13px] border-b border-navy text-navy pb-0.5"
            >
              Continuar navegando
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {items.map((product) => (
              <div key={product.id} className="flex gap-4">
                <Link
                  href={`/produto/${product.slug}`}
                  onClick={closeWishlist}
                  className="relative w-20 h-24 rounded-sm overflow-hidden shrink-0 bg-mist"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/produto/${product.slug}`} onClick={closeWishlist}>
                      <p className="font-display text-[14px] leading-snug pr-2 hover:text-navy transition-colors">
                        {product.name}
                      </p>
                    </Link>
                    <button
                      onClick={() => removeItem(product.id)}
                      aria-label="Remover dos favoritos"
                      className="text-ink/30 hover:text-red-700 transition-colors shrink-0"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <p className="text-[12px] text-ink/40 mb-3">{product.category}</p>

                  <div className="mt-auto">
                    <BuyButton
                      productName={product.name}
                      mlLink={product.mlLink}
                      className="inline-flex items-center justify-center gap-2 bg-ink hover:bg-navy text-paper text-[12px] px-4 py-2.5 rounded-full transition-colors"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
