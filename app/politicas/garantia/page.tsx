import type { Metadata } from "next";
import { ShieldCheck, Factory } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Garantia",
  description: "Conheça a garantia de fabricação da ZippyWall e a proteção ao comprador do marketplace.",
};

export default function GarantiaPage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Garantia" }]}
      eyebrow="Políticas"
      title="Garantia"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-8">
        A garantia dos produtos ZippyWall acontece em duas camadas complementares — a
        nossa, sobre a fabricação, e a do marketplace, sobre toda a transação:
      </p>

      <div className="space-y-6 mb-10">
        <div className="flex gap-4">
          <div className="w-11 h-11 rounded-full bg-navy-mist flex items-center justify-center shrink-0">
            <Factory size={20} strokeWidth={1.5} className="text-navy" />
          </div>
          <div>
            <p className="font-display text-[16px] text-ink mb-1">
              Garantia de fabricação — 30 dias
            </p>
            <p className="text-[14px] text-ink/60 leading-relaxed">
              Como produzimos nosso próprio papel, respondemos diretamente por defeitos
              de fabricação. Se o produto chegar com problema de impressão, textura ou
              corte, a troca é garantida dentro de 30 dias da entrega, sem burocracia.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-11 h-11 rounded-full bg-navy-mist flex items-center justify-center shrink-0">
            <ShieldCheck size={20} strokeWidth={1.5} className="text-navy" />
          </div>
          <div>
            <p className="font-display text-[16px] text-ink mb-1">
              Proteção ao comprador do marketplace
            </p>
            <p className="text-[14px] text-ink/60 leading-relaxed">
              Por ser comprado no Mercado Livre, seu pedido também conta com
              a política de proteção ao comprador da plataforma — cobrindo desde o
              não recebimento do produto até divergências no pedido.
            </p>
          </div>
        </div>
      </div>

      <div className="border hairline rounded-sm bg-mist/40 px-5 py-5">
        <p className="font-display text-[15px] text-ink mb-1.5">Como acionar a garantia</p>
        <p className="text-[13px] text-ink/60 leading-relaxed">
          Abra a solicitação de devolução direto na plataforma do Mercado
          Livre e, se preferir, fale com a gente pelo WhatsApp — acompanhamos
          o processo junto com você até a resolução.
        </p>
      </div>
    </HelpPageLayout>
  );
}
