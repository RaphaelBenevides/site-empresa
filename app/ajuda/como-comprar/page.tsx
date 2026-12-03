import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Como Comprar",
  description: "Veja como funciona a compra dos produtos ZippyWall pelo Mercado Livre.",
};

const steps = [
  {
    title: "Escolha o seu papel de parede",
    desc: "Navegue pelo catálogo, filtre por ambiente ou coleção e escolha a estampa que combina com o seu projeto.",
  },
  {
    title: "Confira os detalhes na página do produto",
    desc: "Veja o tamanho das folhas, a quantidade recomendada para a sua área e demais especificações técnicas.",
  },
  {
    title: "Clique em \u201cComprar\u201d",
    desc: "Você será direcionado(a) para o anúncio do produto no Mercado Livre, onde a compra é finalizada.",
  },
  {
    title: "Finalize a compra no Mercado Livre",
    desc: "Você será redirecionado(a) para a página oficial do produto no Mercado Livre, onde o pagamento, a entrega e a garantia são administrados por eles, com total segurança e proteção ao comprador.",
  },
];

export default function ComoComprarPage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Ajuda", href: "/ajuda" },
        { label: "Como Comprar" },
      ]}
      eyebrow="Ajuda"
      title="Como Comprar"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        A ZippyWall funciona como uma vitrine: aqui você conhece e escolhe o produto, mas
        a compra é sempre concluída diretamente no Mercado Livre. O passo a
        passo é simples:
      </p>

      <ol className="space-y-6 mb-10">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-4">
            <span className="font-display text-[18px] text-navy shrink-0 w-7">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="font-display text-[16px] text-ink mb-1">{step.title}</p>
              <p className="text-[14px] text-ink/60 leading-relaxed">{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex items-start gap-2.5 bg-forest/5 border border-forest/15 rounded-sm px-4 py-3.5">
        <ShieldCheck size={16} className="text-forest shrink-0 mt-0.5" />
        <p className="text-[13px] text-ink/70 leading-relaxed">
          A ZippyWall não processa pagamentos nem tem acesso aos dados do seu cartão — tudo
          isso fica por conta do Mercado Livre, com as mesmas proteções que
          você já conhece da plataforma.
        </p>
      </div>
    </HelpPageLayout>
  );
}
