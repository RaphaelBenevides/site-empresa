import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { searchProducts } from "@/lib/search";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Resultados para "${q}"` : "Busca",
  };
}

export default async function BuscaPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const results = searchProducts(q);

  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-6 py-10">
        <div className="flex items-center gap-1.5 text-[13px] text-ink/50 mb-8">
          <Link href="/" className="hover:text-navy transition-colors">
            Início
          </Link>
          <ChevronRight size={13} />
          <span className="text-ink/70">Busca</span>
        </div>

        <h1 className="font-display text-[32px] text-ink tracking-tightest mb-2">
          Resultados para "{q}"
        </h1>
        <p className="text-[14px] text-ink/50 mb-10">
          {results.length === 0
            ? "Nenhum produto encontrado."
            : `${results.length} produto${results.length > 1 ? "s" : ""} encontrado${
                results.length > 1 ? "s" : ""
              }.`}
        </p>

        {results.length === 0 ? (
          <p className="text-[14px] text-ink/60 max-w-md">
            Não encontramos nada com esse termo. Tente palavras mais simples, como o nome
            de uma textura ("floral", "pássaros", "mármore") ou de um ambiente ("sala",
            "quarto").
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
