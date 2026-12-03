import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/product/ProductCard";
import { getEnvironmentBySlug, environmentDefs } from "@/lib/data/environments";
import { products } from "@/lib/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return environmentDefs.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const environment = getEnvironmentBySlug(slug);
  if (!environment) return {};
  return {
    title: environment.name,
    description: `Papéis de parede ZippyWall para ${environment.name.toLowerCase()}.`,
  };
}

export default async function EnvironmentPage({ params }: PageProps) {
  const { slug } = await params;
  const environment = getEnvironmentBySlug(slug);
  if (!environment) notFound();

  const list = products.filter((p) => p.environment?.includes(environment.name));

  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-6 py-10">
        <div className="flex items-center gap-1.5 text-[13px] text-ink/50 mb-8">
          <Link href="/" className="hover:text-navy transition-colors">
            Início
          </Link>
          <ChevronRight size={13} />
          <Link href="/ambientes" className="hover:text-navy transition-colors">
            Ambientes
          </Link>
          <ChevronRight size={13} />
          <span className="text-ink/70">{environment.name}</span>
        </div>

        <h1 className="font-display text-[32px] text-ink tracking-tightest mb-10">
          {environment.name}
        </h1>

        {list.length === 0 ? (
          <p className="text-[14px] text-ink/50">
            Ainda não temos produtos indicados pra esse ambiente — novidades chegando em
            breve.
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
