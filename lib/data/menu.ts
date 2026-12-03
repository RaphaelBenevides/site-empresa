import { MegaMenuColumn } from "@/lib/types";

// Focus areas for now — the rest of the texture/style taxonomy will be
// expanded once the full catalog is loaded. Each links straight to the
// product that showcases that environment.
export const focusAmbientes = [
  {
    label: "Sala",
    href: "/ambiente/sala",
    image: "/mockups/magnolia-branca-classica-sala.jpg",
  },
  {
    label: "Quarto",
    href: "/ambiente/quarto",
    image: "/mockups/floral-lilas-delicado-quarto.jpg",
  },
  {
    label: "Escritório",
    href: "/ambiente/escritorio",
    image: "/mockups/folhagem-serena-escritorio.jpg",
  },
  {
    label: "Lavabo",
    href: "/ambiente/lavabo",
    image: "/mockups/chinoiserie-passaros-azul-lavabo.jpg",
  },
];

// Same focus areas, plus Cozinha — used only in the header's "Navegue por
// ambiente" mega menu, not on the homepage "Ambientes em destaque" section.
export const megaMenuAmbientes = [
  ...focusAmbientes,
  {
    label: "Cozinha",
    href: "/ambiente/cozinha",
    image: "/mockups/petala-salvia-cozinha.jpg",
  },
];

export const megaMenuColecoes: MegaMenuColumn = {
  title: "Coleções",
  items: [
    { label: "Premium", href: "/colecao/premium" },
    { label: "Exclusivos", href: "/colecao/exclusivos" },
    { label: "Novidades", href: "/colecao/novidades" },
    { label: "Mais vendidos", href: "/colecao/mais-vendidos" },
  ],
};

export const primaryNav = [
  { label: "Categorias", href: "/categorias" },
  { label: "Ambientes", href: "/ambientes" },
  { label: "Coleções", href: "/colecao/casaghar" },
];
