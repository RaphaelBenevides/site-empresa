"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "zippywall-cookie-consent";

interface ConsentPrefs {
  necessary: true;
  performance: boolean;
  preferences: boolean;
}

const categories: {
  key: keyof Omit<ConsentPrefs, "necessary">;
  title: string;
  desc: string;
}[] = [
  {
    key: "performance",
    title: "Cookies de desempenho",
    desc: "Ajudam a entender como as pessoas navegam pelo catálogo, pra gente melhorar a experiência de busca e exibição dos produtos.",
  },
  {
    key: "preferences",
    title: "Cookies de preferências",
    desc: "Lembram escolhas feitas por você durante a visita, como os produtos salvos nos favoritos.",
  },
];

function Toggle({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean;
  onChange?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-navy" : "bg-ink/20",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "inline-block h-4 w-4 transform rounded-full bg-paper transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [prefs, setPrefs] = useState<ConsentPrefs>({
    necessary: true,
    performance: true,
    preferences: true,
  });

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) setVisible(true);
  }, []);

  function save(finalPrefs: ConsentPrefs) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...finalPrefs, savedAt: new Date().toISOString() })
    );
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] flex justify-center px-4 pb-4 sm:px-6">
      <div className="w-full max-w-2xl rounded-sm border hairline bg-paper shadow-2xl overflow-hidden">
        {/* Cabeçalho com a logo ZW */}
        <div className="flex items-center justify-between border-b hairline px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="relative w-7 h-5">
              <Image src="/brand/logo-icon.png" alt="ZippyWall" fill className="object-contain" />
            </span>
            <span className="font-display text-[16px] tracking-tightest text-ink">
              ZippyWall
            </span>
          </div>
          <button
            onClick={() => save(prefs)}
            aria-label="Fechar e manter preferências padrão"
            className="text-ink/40 hover:text-ink transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5 max-h-[60vh] overflow-y-auto">
          <p className="font-display text-[18px] text-ink mb-2">
            Central de Preferências de Privacidade
          </p>
          <p className="text-[13px] text-ink/60 leading-relaxed mb-4">
            Usamos cookies para que o site funcione corretamente e para entender como
            você navega pelo catálogo, o que nos ajuda a melhorar sua experiência. Você
            pode aceitar todos os cookies ou personalizar suas preferências abaixo.
            Saiba mais na nossa{" "}
            <Link
              href="/politicas/privacidade"
              className="text-navy hover:text-navy-deep transition-colors"
            >
              Política de Privacidade
            </Link>
            .
          </p>

          {expanded && (
            <div className="space-y-4 mb-5 border-t hairline pt-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-[15px] text-ink mb-1">
                    Cookies estritamente necessários
                  </p>
                  <p className="text-[12.5px] text-ink/55 leading-relaxed">
                    Essenciais para o funcionamento do site — não podem ser desativados.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] uppercase tracking-wide text-ink/40">
                    Sempre ativos
                  </span>
                  <Toggle checked disabled />
                </div>
              </div>

              {categories.map((cat) => (
                <div key={cat.key} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-[15px] text-ink mb-1">{cat.title}</p>
                    <p className="text-[12.5px] text-ink/55 leading-relaxed">{cat.desc}</p>
                  </div>
                  <Toggle
                    checked={prefs[cat.key]}
                    onChange={() =>
                      setPrefs((p) => ({ ...p, [cat.key]: !p[cat.key] }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() =>
                save({ necessary: true, performance: true, preferences: true })
              }
              className="bg-navy hover:bg-navy-deep text-paper px-5 py-2.5 rounded-full text-[13px] tracking-wide transition-colors"
            >
              Aceitar todos os cookies
            </button>

            {expanded ? (
              <button
                onClick={() => save(prefs)}
                className="border border-navy text-navy hover:bg-navy-mist px-5 py-2.5 rounded-full text-[13px] tracking-wide transition-colors"
              >
                Confirmar minhas escolhas
              </button>
            ) : (
              <button
                onClick={() => setExpanded(true)}
                className="border border-ink/20 text-ink/70 hover:border-navy hover:text-navy px-5 py-2.5 rounded-full text-[13px] tracking-wide transition-colors"
              >
                Personalizar
              </button>
            )}

            <span className="flex items-center gap-1.5 text-[11px] text-ink/40 ml-auto">
              <ShieldCheck size={13} />
              Seus dados, sua escolha
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
