"use client";

import Link from "next/link";
import Image from "next/image";
import { megaMenuAmbientes, megaMenuColecoes } from "@/lib/data/menu";

export function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="absolute left-0 right-0 top-full border-t hairline bg-paper shadow-[0_24px_48px_-12px_rgba(10,10,10,0.12)]">
      <div className="max-w-content mx-auto px-6 py-10">
        <p className="font-display text-[17px] tracking-widest2 uppercase text-gold mb-5">
          Navegue por ambiente
        </p>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-9 grid grid-cols-5 gap-5">
            {megaMenuAmbientes.map((amb) => (
              <Link
                key={amb.label}
                href={amb.href}
                onClick={onNavigate}
                className="group"
              >
                <div className="relative aspect-[4/5] rounded-sm overflow-hidden mb-3">
                  <Image
                    src={amb.image}
                    alt={`Papel de parede aplicado em ${amb.label.toLowerCase()}`}
                    fill
                    className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-300" />
                </div>
                <p className="font-display text-[16px] text-ink group-hover:text-navy transition-colors">
                  {amb.label}
                </p>
              </Link>
            ))}
          </div>

          <div className="col-span-3">
            <p className="font-display text-[17px] tracking-widest2 uppercase text-gold mb-4">
              {megaMenuColecoes.title}
            </p>
            <ul className="space-y-2.5">
              {megaMenuColecoes.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="text-[14px] text-ink/75 hover:text-navy transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
