import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Trabalhe Conosco",
  description: "Envie seu currículo e faça parte do time ZippyWall.",
};

const values = [
  {
    title: "Cuidado com o detalhe",
    desc: "Da estampa à embalagem, buscamos gente que se importa com o resultado final.",
  },
  {
    title: "Autonomia com responsabilidade",
    desc: "Times enxutos, decisões rápidas e espaço real pra contribuir com ideias.",
  },
  {
    title: "Foco em quem compra",
    desc: "Cada escolha — de produto a atendimento — pensada a partir da experiência do cliente.",
  },
];

export default function TrabalheConoscoPage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Trabalhe Conosco" }]}
      eyebrow="Institucional"
      title="Trabalhe Conosco"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Estamos sempre de olho em gente boa pra fazer parte da ZippyWall — do design de
        estampas à produção e ao atendimento. Se você se identifica com o que fazemos e
        quer construir esse projeto com a gente, adoraríamos te conhecer.
      </p>

      <div className="space-y-5 mb-10">
        {values.map((v) => (
          <div key={v.title}>
            <p className="font-display text-[16px] text-ink mb-1">{v.title}</p>
            <p className="text-[14px] text-ink/60 leading-relaxed">{v.desc}</p>
          </div>
        ))}
      </div>

      <a
        href="mailto:comercial@zippywall.com.br?subject=Trabalhe Conosco"
        className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-paper px-6 py-3.5 rounded-full text-[14px] tracking-wide transition-colors"
      >
        <Mail size={16} />
        Enviar currículo
      </a>
      <p className="text-[12px] text-ink/45 mt-3">
        Não temos vaga aberta no momento? Sem problema — guardamos seu contato pra quando
        surgir uma oportunidade com o seu perfil.
      </p>
    </HelpPageLayout>
  );
}
