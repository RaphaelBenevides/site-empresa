import Link from "next/link";
import { Instagram, ShieldCheck, Lock } from "lucide-react";

const columns = [
  {
    title: "Institucional",
    links: [
      { label: "Sobre a ZippyWall", href: "/institucional/sobre" },
      { label: "Nossa Curadoria", href: "/institucional/curadoria" },
      { label: "Trabalhe Conosco", href: "/institucional/trabalhe-conosco" },
      { label: "Imprensa", href: "/institucional/imprensa" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { label: "Central de Ajuda", href: "/ajuda" },
      { label: "Como Comprar", href: "/ajuda/como-comprar" },
      { label: "Prazo de Entrega", href: "/ajuda/prazo-de-entrega" },
      { label: "Rastrear Pedido", href: "/ajuda/rastrear-pedido" },
    ],
  },
  {
    title: "Políticas",
    links: [
      { label: "Trocas e Devoluções", href: "/politicas/trocas-e-devolucoes" },
      { label: "Política de Privacidade", href: "/politicas/privacidade" },
      { label: "Termos de Uso", href: "/politicas/termos-de-uso" },
      { label: "Garantia", href: "/politicas/garantia" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "comercial@zippywall.com.br", href: "mailto:comercial@zippywall.com.br" },
      { label: "Seg a Sex, 9h–19h", href: "#" },
    ],
  },
];

const WHATSAPP_LINK =
  "https://wa.me/5511964201136?text=" +
  encodeURIComponent(
    "Olá! Tenho interesse nos papéis de parede da ZippyWall e gostaria de tirar algumas dúvidas."
  );

export function Footer() {
  return (
    <footer className="bg-ink text-mist mt-24">
      <div className="max-w-content mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-6 gap-10">
        <div className="col-span-2">
          <p className="font-display text-2xl mb-4">
            Zippy<span className="italic text-gold-light">Wall</span>
          </p>
          <p className="text-[14px] text-mist/60 leading-relaxed mb-6 max-w-xs">
            Curadoria de papéis de parede premium para projetos que exigem
            excelência — da sala de estar aos maiores hotéis do país.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.instagram.com/zippywall/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da ZippyWall"
              className="transition-colors hover:text-gold-light"
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="font-display text-[17px] tracking-widest2 uppercase text-gold-light mb-4">
              {col.title}
            </p>
            <ul className="space-y-2.5">
              {col.title === "Contato" && (
                <li>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-mist/70 hover:text-paper transition-colors"
                  >
                    WhatsApp: (11) 96420-1136
                  </a>
                </li>
              )}
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] text-mist/70 hover:text-paper transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-mist/10">
        <div className="max-w-content mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-mist/50">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} /> Compra protegida pelo Mercado Livre
            </span>
            <span className="flex items-center gap-1.5">
              <Lock size={14} /> Site protegido por SSL
            </span>
          </div>
          <span>© {new Date().getFullYear()} ZippyWall. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}
