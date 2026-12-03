"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useWishlistStore } from "@/lib/store/wishlist";
import { BuyButton } from "./BuyButton";
import { ProductSpecsLightboxButton } from "./ProductSpecsLightbox";

const badgeConfig: Record<
  NonNullable<Product["badges"]>[number],
  { label: string; className: string }
> = {
  "mais-vendido": { label: "Mais Vendido", className: "bg-ink text-paper" },
  novo: { label: "Novo", className: "bg-forest text-paper" },
  oferta: { label: "Oferta", className: "bg-red-700 text-paper" },
  exclusivo: { label: "Exclusivo", className: "bg-ink text-paper" },
  "entrega-expressa": {
    label: "Entrega Expressa",
    className: "bg-mist text-ink border border-ink/15",
  },
};

export function ProductCard({ product }: { product: Product }) {
  const favorited = useWishlistStore((s) => s.isFavorited(product.id));
  const toggleItem = useWishlistStore((s) => s.toggleItem);

  return (
    <div className="group relative flex flex-col">
      {/* NOTE: o link pro produto fica isolado num <Link> que só envolve as
          imagens (position: absolute, cobrindo o quadro todo). Os botões de
          favoritar/lupa/comprar ficam FORA desse <Link>, como irmãos por
          cima dele — se ficassem dentro, o <a> do BuyButton (que abre o
          link do marketplace) virava um <a> dentro de outro <a>, o que é
          HTML inválido e quebra a hidratação do Next.js. */}
      <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-mist">
        <Link
          href={`/produto/${product.slug}`}
          className="absolute inset-0 z-0"
          aria-label={product.name}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-opacity duration-500 group-hover:opacity-0"
          />
          <Image
            src={product.imageHover}
            alt=""
            fill
            aria-hidden
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        {/* "novo", "exclusivo", "mais-vendido" e "oferta" ficam escondidos por
            enquanto (pedido do cliente) — não remova do products.ts, só
            filtra aqui na exibição. */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badges
            ?.filter(
              (b) =>
                b !== "novo" &&
                b !== "exclusivo" &&
                b !== "mais-vendido" &&
                b !== "oferta"
            )
            .map((b) => (
            <span
              key={b}
              className={cn(
                "text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full",
                badgeConfig[b].className
              )}
            >
              {badgeConfig[b].label}
            </span>
          ))}
        </div>

        {/* Hover actions */}
        <div className="absolute right-3 bottom-3 flex flex-col gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          {!product.panel && !product.roll && <ProductSpecsLightboxButton />}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleItem(product);
            }}
            aria-label={favorited ? "Remover dos favoritos" : "Favoritar"}
            className={cn(
              "w-9 h-9 rounded-full bg-paper shadow-md flex items-center justify-center transition-colors",
              favorited ? "bg-navy text-paper" : "hover:bg-navy hover:text-paper"
            )}
          >
            <Heart size={16} fill={favorited ? "currentColor" : "none"} />
          </button>
        </div>

        {/* Buy bar */}
        <div className="absolute left-3 right-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <BuyButton
            productName={product.name}
            mlLink={product.mlLink}
            label="Comprar"
            className="w-full bg-ink/90 text-paper text-[12px] py-2.5 rounded-full flex items-center justify-center gap-2 hover:bg-navy transition-colors"
          />
        </div>
      </div>

      <div className="pt-4">
        <p className="text-[11px] uppercase tracking-wide text-ink/40 mb-1">
          {product.category}
        </p>
        <Link href={`/produto/${product.slug}`}>
          <p className="font-display text-[15px] text-ink leading-snug hover:text-navy transition-colors">
            {product.name}
          </p>
        </Link>
      </div>
    </div>
  );
}
