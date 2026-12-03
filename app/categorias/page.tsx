import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { categoryDefs } from "@/lib/data/categories";
import { products } from "@/lib/data/products";

export const metadata = {
  title: "Categorias",
  description: "Explore os papéis de parede ZippyWall por categoria.",
};

export default function CategoriasPage() {
  return (
    <>
      <Header />
      <main className="max-w-content mx-auto px-6 py-14">
        <p className="font-display italic font-semibold text-gold text-[17px] tracking-wide mb-3">
          Navegue pela curadoria
        </p>
        <h1 className="font-display text-[32px] text-ink tracking-tightest mb-10">
          Categorias
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categoryDefs.map((cat) => {
            const sample = products.find((p) => p.category === cat.name);
            const count = products.filter((p) => p.category === cat.name).length;

            return (
              <Link key={cat.slug} href={`/categoria/${cat.slug}`} className="group">
                <div className="relative aspect-square rounded-sm overflow-hidden mb-3 bg-mist">
                  {sample ? (
                    <Image
                      src={sample.image}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-display italic text-ink/30 text-[14px]">
                        Em breve
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
                </div>
                <p className="font-display text-[15px] text-ink group-hover:text-navy transition-colors">
                  {cat.name}
                </p>
                <p className="text-[13px] text-ink/55">
                  {count} {count === 1 ? "produto" : "produtos"}
                </p>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
