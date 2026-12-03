import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Imprensa",
  description: "Contato de imprensa e informações institucionais sobre a ZippyWall.",
};

export default function ImprensaPage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Imprensa" }]}
      eyebrow="Institucional"
      title="Imprensa"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-6">
        Jornalista, produtor(a) de conteúdo ou criador(a) de decoração? Ficamos felizes
        em colaborar com pauta, imagens em alta resolução, informações sobre coleções ou
        entrevistas sobre o processo de fabricação própria da ZippyWall.
      </p>

      <div className="border hairline rounded-sm bg-mist/40 px-5 py-5 mb-8">
        <p className="font-display text-[15px] text-ink mb-1.5">Sobre a ZippyWall</p>
        <p className="text-[13px] text-ink/60 leading-relaxed">
          A ZippyWall é uma curadoria de papéis de parede premium, com estampas
          exclusivas em 3D, mármore, madeira, texturas e coleções autorais, produzidas
          com fabricação própria e entrega para todo o Brasil.
        </p>
      </div>

      <a
        href="mailto:comercial@zippywall.com.br?subject=Imprensa"
        className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-paper px-6 py-3.5 rounded-full text-[14px] tracking-wide transition-colors"
      >
        <Mail size={16} />
        Falar com a imprensa
      </a>
    </HelpPageLayout>
  );
}
