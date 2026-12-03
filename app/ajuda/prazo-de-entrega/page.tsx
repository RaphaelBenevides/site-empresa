import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Prazo de Entrega",
  description: "Entenda onde consultar o prazo de entrega do seu pedido ZippyWall.",
};

export default function PrazoDeEntregaPage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Ajuda", href: "/ajuda" },
        { label: "Prazo de Entrega" },
      ]}
      eyebrow="Ajuda"
      title="Prazo de Entrega"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        Como cada compra é finalizada diretamente no Mercado Livre, o
        prazo de entrega também é calculado e informado por eles — ele varia conforme o
        seu CEP, a modalidade de envio escolhida e a disponibilidade do produto no
        momento da compra.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Antes de finalizar o pedido, o prazo estimado aparece automaticamente na página
        do produto e no checkout do Mercado Livre, bastando informar o seu CEP.
        Após a compra, esse mesmo prazo fica disponível na área de pedidos da sua conta
        no Mercado Livre.
      </p>

      <div className="space-y-3 mb-10">
        <a
          href="https://www.mercadolivre.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border hairline rounded-sm px-5 py-4 transition-colors hover:border-[#FFE600] hover:bg-[#FFFCE8]"
        >
          <span className="text-[14px] font-medium text-ink">
            Consultar prazo no Mercado Livre
          </span>
          <ExternalLink size={15} className="text-ink/40 shrink-0" />
        </a>
      </div>

      <p className="text-[13px] text-ink/50 leading-relaxed">
        Ficou com alguma dúvida antes de comprar? Veja também como{" "}
        <Link href="/ajuda/como-comprar" className="text-navy hover:text-navy-deep transition-colors">
          funciona o processo de compra
        </Link>
        .
      </p>
    </HelpPageLayout>
  );
}
