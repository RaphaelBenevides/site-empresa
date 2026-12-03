import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import {
  getCollectionBySlug,
  collectionDefs,
  productInCollection,
  bestSellerOrder,
} from "@/lib/data/collections";
import { products } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return collectionDefs.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return {
    title: collection.name,
    description: `Papéis de parede da coleção ${collection.name} na ZippyWall.`,
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  // Produtos marcados como "featured" aparecem primeiro, pra dar destaque.
  const list = products
    .filter((p) => productInCollection(p, collection.name))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  if (collection.name === "Mais vendidos") {
    list.sort(
      (a, b) => bestSellerOrder.indexOf(a.slug) - bestSellerOrder.indexOf(b.slug)
    );
  }

  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-6 py-10">
        <div className="flex items-center gap-1.5 text-[13px] text-ink/50 mb-8">
          <Link href="/" className="hover:text-navy transition-colors">
            Início
          </Link>
          <ChevronRight size={13} />
          <span className="text-ink/70">Coleções</span>
          <ChevronRight size={13} />
          <span className="text-ink/70">{collection.name}</span>
        </div>

        <p className="text-[17px] uppercase tracking-widest2 text-gold mb-3">
          Coleção
        </p>
        <h1 className="font-display text-[32px] text-ink tracking-tightest mb-10">
          {collection.name}
        </h1>

        {list.length === 0 ? (
          <p className="text-[14px] text-ink/50">
            Ainda não temos produtos nessa coleção — novidades chegando em breve.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {list.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
