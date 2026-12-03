"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { searchProducts } from "@/lib/search";
import { cn } from "@/lib/utils";

const PREVIEW_LIMIT = 6;

export function SearchBar({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const router = useRouter();
  const trimmed = query.trim();
  const allResults = trimmed.length >= 2 ? searchProducts(trimmed) : [];
  const results = allResults.slice(0, PREVIEW_LIMIT);

  function goToFullResults() {
    if (trimmed.length >= 2) {
      router.push(`/busca?q=${encodeURIComponent(trimmed)}`);
      setOpen(false);
    }
  }

  function handleSearchClick() {
    setPulse(true);
    if (trimmed.length >= 2) {
      goToFullResults();
    } else {
      inputRef.current?.focus();
    }
    setTimeout(() => setPulse(false), 220);
  }

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isDesktop = variant === "desktop";

  return (
    <div
      ref={containerRef}
      className={isDesktop ? "hidden md:flex flex-1 max-w-xl mx-auto relative" : "relative"}
    >
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (e.key === "Enter") goToFullResults();
        }}
        placeholder={
          isDesktop ? "Buscar por textura, ambiente ou coleção..." : "Buscar produtos..."
        }
        className={
          isDesktop
            ? "w-full bg-mist rounded-full pl-5 pr-12 py-3 text-[14px] placeholder:text-ink/40 focus:outline-none focus:ring-1 focus:ring-navy transition-all"
            : "w-full bg-mist rounded-full pl-4 pr-12 py-2.5 text-[14px] focus:outline-none focus:ring-1 focus:ring-navy"
        }
      />
      <button
        type="button"
        onClick={handleSearchClick}
        aria-label="Buscar"
        className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-ink/70 hover:text-navy transition-colors"
      >
        <SearchIcon
          size={isDesktop ? 18 : 16}
          strokeWidth={3}
          className={cn("transition-transform duration-200", pulse ? "scale-75" : "scale-100")}
        />
      </button>
      {query && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            setOpen(false);
          }}
          aria-label="Limpar busca"
          className="absolute right-11 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink transition-colors"
        >
          <X size={15} />
        </button>
      )}

      {open && trimmed.length >= 2 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-paper border hairline rounded-sm shadow-lg z-50 max-h-[70vh] overflow-y-auto">
          {results.length > 0 ? (
            <>
              <ul className="divide-y hairline">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/produto/${p.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-mist/60 transition-colors"
                    >
                      <span className="relative w-11 h-11 rounded-sm overflow-hidden shrink-0 bg-mist">
                        <Image src={p.image} alt={p.name} fill className="object-cover" />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[13.5px] text-ink truncate">{p.name}</span>
                        <span className="block text-[12px] text-ink/50">{p.category}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={goToFullResults}
                className="block w-full text-center px-4 py-3 text-[13px] font-medium text-navy hover:bg-mist/60 hover:text-navy-deep transition-colors border-t hairline"
              >
                Ver todos os {allResults.length} resultados para "{trimmed}"
              </button>
            </>
          ) : (
            <p className="px-4 py-5 text-[13px] text-ink/50 text-center">
              Nenhum produto encontrado para "{query}".
            </p>
          )}
        </div>
      )}
    </div>
  );
}
