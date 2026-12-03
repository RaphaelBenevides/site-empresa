import { Truck, MessageCircle, BadgeCheck, ShieldCheck } from "lucide-react";

const items = [
  { icon: Truck, label: "Frete para todo o Brasil" },
  { icon: MessageCircle, label: "Atendimento via WhatsApp" },
  { icon: BadgeCheck, label: "Compra protegida no Mercado Livre" },
  { icon: ShieldCheck, label: "Garantia de satisfação" },
];

export function TopBar() {
  return (
    <div className="hidden md:block bg-ink text-mist">
      <div className="max-w-content mx-auto px-6">
        <ul className="flex items-center justify-center gap-10 py-2.5 text-[13px] tracking-wide">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon size={14} strokeWidth={1.75} className="text-gold-light" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
