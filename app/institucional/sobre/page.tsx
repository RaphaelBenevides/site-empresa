import type { Metadata } from "next";
import { Factory, Ruler, Layers, Truck } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Sobre a ZippyWall",
  description:
    "Conheça a ZippyWall: papel de parede premium de fabricação própria, com curadoria exclusiva e entrega para todo o Brasil.",
};

const pillars = [
  {
    icon: Factory,
    title: "Fabricação própria",
    desc: "Produzimos nosso próprio papel, do zero, com controle total de qualidade em cada etapa — não somos revendedores de estampas genéricas.",
  },
  {
    icon: Layers,
    title: "Textura e acabamento fosco",
    desc: "Um papel com relevo real, não apenas uma imagem impressa lisa, com acabamento fosco que traz sofisticação a qualquer ambiente.",
  },
  {
    icon: Ruler,
    title: "Sob medida para o seu projeto",
    desc: "Folhas de 30x47 cm, autoadesivas, pensadas para você calcular exatamente a quantidade certa e aplicar sem complicação.",
  },
  {
    icon: Truck,
    title: "Presença em todo o Brasil",
    desc: "Da sala de estar aos maiores hotéis do país, entregamos para todo o território nacional através dos nossos parceiros de logística.",
  },
];

export default function SobrePage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Sobre a ZippyWall" }]}
      eyebrow="Institucional"
      title="Sobre a ZippyWall"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        A ZippyWall nasceu de uma constatação simples: transformar uma parede deveria
        ser tão fácil quanto inspirador. Por isso, decidimos ir além de vender papel de
        parede — passamos a produzir o nosso próprio, do zero ao acabamento final, para
        garantir que cada folha que chega até você tenha a qualidade que um projeto de
        decoração de verdade merece.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        Hoje somos uma curadoria de papéis de parede premium — com estampas exclusivas em
        3D, mármore, madeira, texturas e coleções autorais, organizadas por ambiente e
        estilo, pra facilitar a escolha de quem quer resultado profissional sem precisar
        contratar um projeto de decoração do zero.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Trabalhamos com uma premissa clara: qualidade de fabricação própria, curadoria
        exclusiva de design e uma experiência de compra 100% segura através dos nossos
        parceiro Mercado Livre — do primeiro clique até o papel aplicado na sua
        parede.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 mb-10">
        {pillars.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-navy-mist flex items-center justify-center shrink-0">
              <Icon size={18} strokeWidth={1.5} className="text-navy" />
            </div>
            <div>
              <p className="font-display text-[15px] text-ink mb-1">{title}</p>
              <p className="text-[13px] text-ink/60 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border hairline rounded-sm bg-mist/40 px-5 py-5">
        <p className="font-display text-[15px] text-ink mb-1.5">Exclusividade em cada estampa</p>
        <p className="text-[13px] text-ink/60 leading-relaxed">
          Cada coleção da ZippyWall passa por uma curadoria própria — não replicamos
          estampas genéricas de catálogo. É esse cuidado que diferencia um ambiente
          decorado de um ambiente que conta uma história.
        </p>
      </div>
    </HelpPageLayout>
  );
}
