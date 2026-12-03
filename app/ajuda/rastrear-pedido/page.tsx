import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Rastrear Pedido",
  description: "Saiba como rastrear o seu pedido ZippyWall pelo Mercado Livre.",
};

export default function RastrearPedidoPage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Ajuda", href: "/ajuda" },
        { label: "Rastrear Pedido" },
      ]}
      eyebrow="Ajuda"
      title="Rastrear Pedido"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        O rastreamento do seu pedido é feito diretamente na plataforma onde a compra foi
        realizada — a ZippyWall não tem acesso a essas informações, já que quem cuida do
        envio e da logística é o próprio marketplace.
      </p>

      <div className="space-y-8">
        <div>
          <p className="font-display text-[16px] text-ink mb-2">Comprou no Mercado Livre</p>
          <p className="text-[14px] text-ink/60 leading-relaxed mb-3">
            Acesse sua conta, vá até <span className="text-ink">“Minhas compras”</span> e
            selecione o pedido para ver o status de envio em tempo real.
          </p>
          <a
            href="https://www.mercadolivre.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-3 border hairline rounded-sm px-5 py-4 transition-colors hover:border-[#FFE600] hover:bg-[#FFFCE8]"
          >
            <span className="text-[14px] font-medium text-ink">
              Acessar Mercado Livre
            </span>
            <ExternalLink size={15} className="text-ink/40 shrink-0" />
          </a>
        </div>
      </div>
    </HelpPageLayout>
  );
}
