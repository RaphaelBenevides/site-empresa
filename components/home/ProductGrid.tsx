import { products } from "@/lib/data/products";
import { productInCollection } from "@/lib/data/collections";
import { ProductCard } from "@/components/product/ProductCard";

export function ProductGrid() {
  const list = products.filter((p) => productInCollection(p, "CasaGhar"));

  return (
    <section id="colecoes" className="max-w-content mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <p className="font-display italic font-semibold text-gold text-[17px] tracking-wide mb-3">
          Coleção
        </p>
        <h2 className="font-display text-[32px] text-ink tracking-tightest">
          CasaGhar
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
