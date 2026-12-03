import { featuredCollections } from "./products";
import type { Product } from "@/lib/types";

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");
}

export interface CollectionDef {
  name: string;
  slug: string;
}

export const collectionDefs: CollectionDef[] = featuredCollections.map((name) => ({
  name,
  slug: slugify(name),
}));

export function getCollectionBySlug(slug: string): CollectionDef | undefined {
  return collectionDefs.find((c) => c.slug === slug);
}

// `collection` normalmente é uma string só, mas pode ser um array quando o
// produto pertence a mais de uma coleção — essa função checa os dois casos.
export function productInCollection(
  product: Pick<Product, "collection">,
  name: string
): boolean {
  return Array.isArray(product.collection)
    ? product.collection.includes(name)
    : product.collection === name;
}

// Ordem em que os "Mais vendidos" aparecem na coleção.
export const bestSellerOrder = [
  "floral-campestre",
  "painel-jardim-magnolias-cerejeiras",
  "trepadeira-azul-serena",
  "chinoiserie-passaros-azul",
  "xadrez-serenity",
  "capivara-floratta",
];
