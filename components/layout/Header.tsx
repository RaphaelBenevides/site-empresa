"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, X, ChevronDown } from "lucide-react";
import { primaryNav, megaMenuAmbientes, megaMenuColecoes } from "@/lib/data/menu";
import { categoryDefs } from "@/lib/data/categories";
import { MegaMenu } from "./MegaMenu";
import { CategoriesDropdown } from "./CategoriesDropdown";
import { CollectionsDropdown } from "./CollectionsDropdown";
import { TopBar } from "./TopBar";
import { SearchBar } from "./SearchBar";
import { WishlistDrawer } from "@/components/wishlist/WishlistDrawer";
import { useWishlistStore } from "@/lib/store/wishlist";
import { cn } from "@/lib/utils";

// Cada item do menu mobile com submenu usa essa lista de links pra montar o
// acordeão (mesmo conteúdo dos menus suspensos do desktop, só que expansível
// ao toque em vez de aparecer no hover).
const mobileSubmenus: Record<string, { label: string; href: string }[]> = {
  Categorias: categoryDefs.map((c) => ({ label: c.name, href: `/categoria/${c.slug}` })),
  Ambientes: megaMenuAmbientes.map((a) => ({ label: a.label, href: a.href })),
  Coleções: megaMenuColecoes.items,
};

export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const itemCount = useWishlistStore((s) => s.itemCount());
  const openWishlist = useWishlistStore((s) => s.openWishlist);

  // Reidrata os favoritos salvos no navegador só depois que o componente já
  // montou, pra não gerar HTML diferente do que o servidor renderizou.
  useEffect(() => {
    useWishlistStore.persist.rehydrate();
  }, []);

  function closeMobileMenu() {
    setMobileOpen(false);
    setMobileExpanded(null);
  }

  return (
    <>
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur">
      <TopBar />

      <div className="max-w-content mx-auto px-6">
        <div className="flex items-center gap-8 py-5">
          <button
            className="lg:hidden"
            aria-label="Abrir menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>

          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
          >
            <span className="relative w-12 h-8">
              <Image
                src="/brand/logo-icon.png"
                alt="ZippyWall"
                fill
                className="object-contain"
                priority
              />
            </span>
            <span className="font-display text-[32px] tracking-tightest text-ink">
              ZippyWall
            </span>
          </Link>

          <SearchBar variant="desktop" />

          <div className="flex items-center gap-6 ml-auto">
            <button
              onClick={openWishlist}
              aria-label="Favoritos"
              className="relative text-ink hover:text-navy transition-colors"
            >
              <Heart size={28} strokeWidth={2.25} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-navy text-paper text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-6 pb-4">
        <SearchBar variant="mobile" />
      </div>

      {/* Primary nav / mega menu trigger row */}
      <nav
        className="hidden lg:block border-t hairline relative"
        onMouseLeave={() => setActiveMenu(null)}
      >
        <ul className="max-w-content mx-auto px-6 flex items-center gap-10">
          {primaryNav.map((item) => {
            const hasDropdown = ["Categorias", "Ambientes", "Coleções"].includes(
              item.label
            );
            const isActive = activeMenu === item.label;
            return (
              <li key={item.label} onMouseEnter={() => setActiveMenu(item.label)}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 py-4 text-[14px] font-bold tracking-wide uppercase transition-colors border-b-2 border-transparent",
                    isActive
                      ? "text-navy-deep border-navy-deep"
                      : "text-ink/80 hover:text-navy-deep"
                  )}
                >
                  {item.label}
                  {hasDropdown && (
                    <ChevronDown
                      size={15}
                      strokeWidth={2}
                      className={cn(
                        "transition-transform duration-200 ease-smooth",
                        isActive ? "rotate-180 text-navy-deep" : "text-ink/50"
                      )}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {activeMenu === "Ambientes" && (
          <MegaMenu onNavigate={() => setActiveMenu(null)} />
        )}
        {activeMenu === "Categorias" && (
          <CategoriesDropdown onNavigate={() => setActiveMenu(null)} />
        )}
        {activeMenu === "Coleções" && (
          <CollectionsDropdown onNavigate={() => setActiveMenu(null)} />
        )}
      </nav>
    </header>

    {/* Mobile drawer — fica FORA do <header> de propósito: o header usa
        backdrop-blur, e um ancestral com backdrop-filter/filter/transform
        cria um novo "containing block" que prende qualquer position:fixed
        de dentro dele às dimensões do próprio header, em vez da tela toda.
        Era exatamente isso que fazia o menu mobile (e os favoritos) ficarem
        "cortados" no celular. */}
    {mobileOpen && (
      <div className="fixed inset-0 z-[60] lg:hidden">
        <div
          className="absolute inset-0 bg-ink/40"
          onClick={closeMobileMenu}
        />
        <div className="absolute left-0 top-0 h-full w-[85%] max-w-sm bg-paper p-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <span className="font-display text-xl text-ink">ZippyWall</span>
            <button onClick={closeMobileMenu} aria-label="Fechar menu">
              <X size={22} />
            </button>
          </div>
          <ul className="space-y-1">
            {primaryNav.map((item) => {
              const submenu = mobileSubmenus[item.label];
              const isExpanded = mobileExpanded === item.label;

              if (!submenu) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="block py-3 text-[15px] border-b hairline"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.label} className="border-b hairline">
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={closeMobileMenu}
                      className="flex-1 py-3 text-[15px]"
                    >
                      {item.label}
                    </Link>
                    <button
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                      aria-label={
                        isExpanded
                          ? `Recolher ${item.label}`
                          : `Ver subcategorias de ${item.label}`
                      }
                      aria-expanded={isExpanded}
                      className="p-3 -mr-3 text-ink/50"
                    >
                      <ChevronDown
                        size={17}
                        strokeWidth={2}
                        className={cn(
                          "transition-transform duration-200 ease-smooth",
                          isExpanded && "rotate-180 text-navy-deep"
                        )}
                      />
                    </button>
                  </div>
                  {isExpanded && (
                    <ul className="pb-3 pl-3 space-y-0.5">
                      {submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={closeMobileMenu}
                            className="block py-2 text-[14px] text-ink/70"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    )}

    <WishlistDrawer />
    </>
  );
}
