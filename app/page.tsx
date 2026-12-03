import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Benefits } from "@/components/home/Benefits";
import { Differentials } from "@/components/home/Differentials";
import { ProductGrid } from "@/components/home/ProductGrid";
import { FAQ } from "@/components/home/FAQ";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "ZippyWall",
    url: "https://www.zippywall.com.br",
    description:
      "Papéis de parede premium em 3D, mármore, madeira e coleções exclusivas com entrega para todo o Brasil.",
    image: "https://www.zippywall.com.br/og-image.jpg",
    telephone: "+55 11 96420-1136",
    priceRange: "R$199 - R$450",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Differentials />
        <ProductGrid />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
