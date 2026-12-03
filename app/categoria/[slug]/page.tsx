import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { getCategoryBySlug, categoryDefs } from "@/lib/data/categories";
import { products } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categoryDefs.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `Papéis de parede da categoria ${category.name} na ZippyWall.`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const list = products.filter((p) => p.category === category.name);

  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-6 py-10">
        <div className="flex items-center gap-1.5 text-[13px] text-ink/50 mb-8">
          <Link href="/" className="hover:text-navy transition-colors">
            Início
          </Link>
          <ChevronRight size={13} />
          <Link href="/categorias" className="hover:text-navy transition-colors">
            Categorias
          </Link>
          <ChevronRight size={13} />
          <span className="text-ink/70">{category.name}</span>
        </div>

        <h1 className="font-display text-[32px] text-ink tracking-tightest mb-10">
          {category.name}
        </h1>

        {list.length === 0 ? (
          <p className="text-[14px] text-ink/50">
            Ainda não temos produtos nessa categoria — novidades chegando em breve.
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
