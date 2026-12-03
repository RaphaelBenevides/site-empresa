"use client";

import { useState } from "react";
import { Clock, ExternalLink, ShoppingBag, X, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

interface BuyButtonProps {
  productName: string;
  mlLink?: string;
  className?: string;
  label?: string;
  iconOnly?: boolean;
}

export function BuyButton({
  productName,
  mlLink,
  className,
  label = "Comprar",
  iconOnly = false,
}: BuyButtonProps) {
  const [open, setOpen] = useState(false);
  const hasLink = Boolean(mlLink);

  // Sem anúncio real cadastrado ainda: em vez de linkar pra uma busca
  // genérica no marketplace (que pode cair no anúncio de outro vendedor,
  // com outro produto), mostramos um estado desabilitado. Assim que o
  // mlLink desse produto for preenchido em products.ts, o
  // botão volta a funcionar normalmente.
  if (!hasLink) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Anúncio em preparação"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        className={
          className
            ? cn(className, "opacity-50 cursor-not-allowed grayscale")
            : "inline-flex items-center justify-center gap-2 bg-ink/30 text-paper py-3.5 rounded-full text-[14px] tracking-wide cursor-not-allowed"
        }
      >
        <Clock size={16} />
        {!iconOnly && "Em breve"}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className={
          className ??
          "inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-paper py-3.5 rounded-full text-[14px] tracking-wide transition-colors"
        }
      >
        <ShoppingBag size={16} />
        {!iconOnly && label}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="absolute inset-0 bg-ink/50"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative bg-paper w-full sm:max-w-sm sm:rounded-sm rounded-t-2xl p-6 sm:p-7 shadow-2xl">
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute right-4 top-4 text-ink/40 hover:text-ink transition-colors"
            >
              <X size={18} />
            </button>

            <p className="font-display text-[18px] mb-1 pr-6">Onde comprar</p>
            <p className="text-[13px] text-ink/50 mb-4 leading-relaxed pr-4">
              {productName} está disponível no Mercado Livre. Clique abaixo para
              finalizar a compra:
            </p>

            <div className="flex items-start gap-2 bg-forest/5 border border-forest/15 rounded-sm px-3.5 py-3 mb-5">
              <ShieldCheck size={16} className="text-forest shrink-0 mt-0.5" />
              <p className="text-[12px] text-ink/70 leading-relaxed">
                Compre sem medo: o pagamento, a entrega e a garantia são
                administrados diretamente pelo Mercado Livre, com toda a
                segurança e a proteção ao comprador da plataforma.
              </p>
            </div>

            <div className="space-y-3">
              {mlLink && (
                <a
                  href={mlLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between gap-3 border hairline rounded-sm px-5 py-4 transition-colors",
                    "hover:border-[#FFE600] hover:bg-[#FFFCE8]"
                  )}
                >
                  <span className="text-[14px] font-medium text-ink">
                    Comprar no Mercado Livre
                  </span>
                  <ExternalLink size={15} className="text-ink/40 shrink-0" />
                </a>
              )}
            </div>

            <p className="text-[11px] text-ink/35 mt-5 text-center">
              Você será redirecionado(a) para o site oficial do Mercado Livre
              para finalizar a compra com segurança.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
