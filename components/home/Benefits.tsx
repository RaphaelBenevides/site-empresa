import { Truck, ShieldCheck, Award, Headset } from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Entrega Rápida",
    desc: "Enviamos para todo o Brasil com rastreio em tempo real.",
  },
  {
    icon: ShieldCheck,
    title: "Compre Sem Medo",
    desc: "Pagamento e entrega ficam por conta do Mercado Livre — sua compra está protegida do início ao fim.",
  },
  {
    icon: Award,
    title: "Compra Garantida",
    desc: "Satisfação garantida com a política de proteção ao comprador do Mercado Livre.",
  },
  {
    icon: Headset,
    title: "Suporte Especializado",
    desc: "Time de design pronto para orientar sua escolha.",
  },
];

export function Benefits() {
  return (
    <section className="border-y hairline bg-mist/50">
      <div className="max-w-content mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        {benefits.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex flex-col items-start gap-3">
            <div className="w-11 h-11 rounded-full bg-navy-mist flex items-center justify-center">
              <Icon size={20} strokeWidth={1.5} className="text-navy" />
            </div>
            <p className="font-display text-[17px] text-ink">{title}</p>
            <p className="text-[14px] text-ink/55 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
