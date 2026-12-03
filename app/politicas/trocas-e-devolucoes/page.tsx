import type { Metadata } from "next";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Trocas e Devoluções",
  description: "Entenda como funcionam trocas e devoluções para compras feitas no Mercado Livre.",
};

export default function TrocasEDevolucoesPage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Trocas e Devoluções" },
      ]}
      eyebrow="Políticas"
      title="Trocas e Devoluções"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        Como toda compra ZippyWall é finalizada no Mercado Livre, trocas e
        devoluções seguem a política oficial da plataforma — é por ali que a
        solicitação deve ser aberta, dentro do prazo e das condições definidas pelo
        Mercado Livre.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Em geral, isso inclui o direito de arrependimento (compra feita fora de loja
        física) e a troca em caso de produto com defeito de fabricação. Além dessa
        cobertura do marketplace, a ZippyWall oferece garantia própria de 30 dias contra
        defeito de fabricação — a solicitação é feita normalmente pelo canal de
        devolução do Mercado Livre, e nós damos suporte durante todo o processo.
      </p>

      <div className="space-y-3 mb-10">
        <a
          href="https://www.mercadolivre.com.br"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border hairline rounded-sm px-5 py-4 transition-colors hover:border-[#FFE600] hover:bg-[#FFFCE8]"
        >
          <span className="text-[14px] font-medium text-ink">
            Abrir devolução no Mercado Livre
          </span>
          <ExternalLink size={15} className="text-ink/40 shrink-0" />
        </a>
      </div>

      <div className="flex items-start gap-2.5 bg-forest/5 border border-forest/15 rounded-sm px-4 py-3.5">
        <ShieldCheck size={16} className="text-forest shrink-0 mt-0.5" />
        <p className="text-[13px] text-ink/70 leading-relaxed">
          Ficou com dúvida sobre uma troca em andamento? Fale com a gente pelo WhatsApp —
          conseguimos acompanhar o seu caso junto ao Mercado Livre.
        </p>
      </div>
    </HelpPageLayout>
  );
}
