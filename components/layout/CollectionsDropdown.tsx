import Link from "next/link";
import { megaMenuColecoes } from "@/lib/data/menu";

export function CollectionsDropdown({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="absolute left-0 right-0 top-full border-t hairline bg-paper shadow-[0_24px_48px_-12px_rgba(10,10,10,0.12)]">
      <div className="max-w-content mx-auto px-6 py-8">
        <p className="font-display text-[17px] tracking-widest2 uppercase text-gold mb-5">
          {megaMenuColecoes.title}
        </p>
        <div className="grid grid-cols-4 gap-x-8 gap-y-3">
          {megaMenuColecoes.items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className="text-[14px] text-ink/75 hover:text-navy transition-colors duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
