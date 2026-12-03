import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag, Truck, PackageSearch, ChevronRight } from "lucide-react";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Central de Ajuda",
  description:
    "Tire suas dúvidas sobre como comprar, prazo de entrega e rastreamento de pedidos ZippyWall.",
};

const topics = [
  {
    href: "/ajuda/como-comprar",
    icon: ShoppingBag,
    title: "Como Comprar",
    desc: "Entenda como funciona a compra pelo Mercado Livre.",
  },
  {
    href: "/ajuda/prazo-de-entrega",
    icon: Truck,
    title: "Prazo de Entrega",
    desc: "Veja onde consultar o prazo estimado para o seu pedido.",
  },
  {
    href: "/ajuda/rastrear-pedido",
    icon: PackageSearch,
    title: "Rastrear Pedido",
    desc: "Saiba como acompanhar o status da sua entrega.",
  },
];

export default function AjudaPage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Ajuda" }]}
      eyebrow="Ajuda"
      title="Central de Ajuda"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        A ZippyWall é uma vitrine com curadoria de papéis de parede premium. Aqui você
        conhece as estampas, os detalhes técnicos e escolhe o produto ideal para o seu
        projeto — mas a compra em si, o pagamento, a entrega e o rastreamento são
        processados diretamente pelo Mercado Livre, com toda a segurança
        e a proteção ao comprador da plataforma.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Por isso, para essas etapas, o canal oficial é sempre o Mercado Livre. Veja abaixo os temas mais comuns:
      </p>

      <div className="grid sm:grid-cols-1 gap-3 mb-12">
        {topics.map(({ href, icon: Icon, title, desc }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-4 border hairline rounded-sm px-5 py-4 transition-colors hover:border-navy hover:bg-navy-mist"
          >
            <div className="w-11 h-11 rounded-full bg-navy-mist flex items-center justify-center shrink-0">
              <Icon size={20} strokeWidth={1.5} className="text-navy" />
            </div>
            <div className="flex-1">
              <p className="font-display text-[16px] text-ink">{title}</p>
              <p className="text-[13px] text-ink/55 leading-relaxed">{desc}</p>
            </div>
            <ChevronRight size={16} className="text-ink/30 shrink-0" />
          </Link>
        ))}
      </div>

      <div className="border hairline rounded-sm bg-mist/40 px-5 py-5">
        <p className="font-display text-[15px] text-ink mb-1.5">Ainda com dúvidas?</p>
        <p className="text-[13px] text-ink/60 leading-relaxed">
          Confira também as{" "}
          <Link href="/#faq" className="text-navy hover:text-navy-deep transition-colors">
            perguntas frequentes
          </Link>{" "}
          sobre os produtos, ou fale com a gente diretamente pelo botão de WhatsApp no
          canto da tela.
        </p>
      </div>
    </HelpPageLayout>
  );
}
