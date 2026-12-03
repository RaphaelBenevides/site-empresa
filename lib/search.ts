import { Product } from "@/lib/types";
import { products } from "@/lib/data/products";

// Remove acentos e caixa alta pra permitir buscas como "passaro" encontrar
// "Pássaros", ou "flor" encontrar "Floral".
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function searchProducts(query: string, limit?: number): Product[] {
  const q = normalize(query.trim());
  if (!q) return [];

  const matches = products
    .map((p) => {
      const name = normalize(p.name);
      const collectionText = Array.isArray(p.collection)
        ? p.collection.join(" ")
        : p.collection ?? "";
      const rest = normalize(
        [p.category, collectionText, ...(p.environment ?? [])].join(" ")
      );

      // Nome tem prioridade sobre categoria/coleção/ambiente na ordenação.
      let score = -1;
      if (name.includes(q)) score = 2;
      else if (rest.includes(q)) score = 1;

      return { product: p, score };
    })
    .filter((r) => r.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.product);

  return typeof limit === "number" ? matches.slice(0, limit) : matches;
}
