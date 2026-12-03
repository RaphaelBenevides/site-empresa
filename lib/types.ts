export const CATEGORY_NAMES = [
  "Floral",
  "Linha Pássaros",
  "Linha Praia",
  "Linha Folhas",
  "Linha Linho",
  "Infantil",
  "Abstratos",
  "Diversos",
  "Azulejo",
  "Painéis Sob Medida",
] as const;

export type CategoryName = (typeof CATEGORY_NAMES)[number];

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: CategoryName;
  // Normalmente uma coleção só (string), mas um produto pode pertencer a
  // mais de uma (ex: também um destaque exclusivo de uma curadoria) — nesse
  // caso use um array.
  collection?: string | string[];
  // Marca o produto pra aparecer primeiro dentro da coleção, dando destaque.
  featured?: boolean;
  environment?: string[];
  image: string;
  imageHover: string;
  // Segunda foto opcional de ambiente — quando presente, a galeria da
  // página de produto mostra 3 imagens (estampa + 2 ambientes) em vez de 2.
  imageHover2?: string;
  // Presente só nos painéis sob medida (faixas numeradas — Parte 1, 2, 3…
  // — pra paredes grandes). `fullImage` é a estampa inteira, na proporção
  // real (a `image` normal é só um recorte 4:5 pros cards do catálogo).
  panel?: {
    fullImage: string;
    // Proporção ("largura / altura") das duas fotos de ambiente da galeria,
    // quando for diferente da estampa completa.
    ambientRatio?: string;
    imageWidth: number;
    imageHeight: number;
    // Imagem explicativa pronta (estampa dividida em Parte 1…N, com as
    // medidas escritas) mostrada no bloco "Como o painel vem".
    stripsGuide?: {
      image: string;
      width: number;
      height: number;
      alt: string;
    };
    // Infográfico "O seu papel de parede sob medida" (rolo em tubete, partes
    // numeradas, como aplicar). Entra como última imagem da galeria.
    howItWorks?: {
      image: string;
      width: number;
      height: number;
    };
  };
  // Presente só nos produtos vendidos em ROLO de tamanho fixo (ex.: 0,45 m de
  // largura × 3 m de comprimento). A página mostra a calculadora de rolos no
  // lugar da conta de folhas. `ambientRatio` é a proporção ("largura / altura")
  // das fotos de ambiente da galeria.
  roll?: {
    widthCm: number;
    lengthCm: number;
    ambientRatio?: string;
  };
  priceOld?: number;
  price: number;
  rating: number;
  reviewsCount: number;
  soldCount: number;
  badges?: ("mais-vendido" | "novo" | "oferta" | "exclusivo" | "entrega-expressa")[];
  stock?: number;
  // Link para a página real do produto no Mercado Livre — a compra
  // acontece lá, não no site. Opcionais e propositalmente SEM placeholder:
  // um link de busca genérico pode levar a anúncios de outros vendedores
  // com o mesmo nome, então enquanto o anúncio real não existe o produto
  // fica sem link nenhum (o BuyButton mostra "Em breve"). Preencha aqui
  // assim que o anúncio real estiver no ar; veja README.
  mlLink?: string;
}

export interface Category {
  id: string;
  name: CategoryName;
  slug: string;
  image: string;
  count: number;
}

export interface MegaMenuColumn {
  title: string;
  items: { label: string; href: string }[];
}
