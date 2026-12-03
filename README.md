# ZippyWall — Catálogo Premium de Papel de Parede

E-commerce premium de papel de parede, construído com Next.js 15 (App Router), TypeScript, Tailwind CSS e Zustand.

## Modelo do site

O ZippyWall funciona como **vitrine/catálogo** — a pessoa navega pelos produtos, vê fotos aplicadas em ambientes reais, escolhe o pacote de folhas, mas a **compra em si acontece no Mercado Livre**. Não há carrinho, checkout, login ou processamento de pagamento no site.

Cada produto tem um link (`mlLink`, em `lib/data/products.ts`). Ao clicar em "Comprar", a pessoa é redirecionada para o anúncio no Mercado Livre, em uma nova aba.

> **Antes de publicar**: confira se o `mlLink` de cada produto aponta para o anúncio certo. Troque pelo link real do anúncio de cada produto em `lib/data/products.ts` assim que os anúncios estiverem no ar.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

> Nota: o build precisa de acesso à internet na primeira vez para baixar as fontes do Google (Fraunces, Inter, IBM Plex Mono) via `next/font/google`. Isso é automático — não requer nenhuma configuração.

## O que já está pronto

- **TopBar** com gatilhos de confiança (frete, WhatsApp, compra protegida no marketplace, garantia)
- **Header** com logo, busca centralizada e favoritos (sem login/conta)
- **Mega Menu** completo (Categorias/Texturas, Estilos, Ambientes, Coleções + banner promocional), com drawer mobile
- **Hero** com swatches interativos de textura
- **Seção de Benefícios**, **Grid de Categorias**, **Grid de Produtos** com abas de coleção
- **ProductCard**: troca de imagem no hover, badges, botão "Comprar" (abre o link do Mercado Livre) e favoritar
- **Página de Produto** (`/produto/[slug]`): galeria com foto aplicada no ambiente, pacotes de folhas (50/100), botão "Comprar" e favoritar
- **Favoritos**: lista persistente no navegador (`lib/store/wishlist.ts`, Zustand + localStorage), acessível pelo ícone de coração no Header, num drawer lateral com o botão "Comprar" de cada item
- **Botão "Comprar"** (`components/product/BuyButton.tsx`): modal com os dois links do marketplace, abre em nova aba
- **Footer** institucional completo com newsletter placeholder, redes sociais e selos de segurança
- JSON-LD (`schema.org/Store`) + Open Graph + metadata SEO no `layout.tsx`
- Design tokens em `tailwind.config.ts` (paleta verde floresta `#29543A`, navy `#0B2447`, dourado `#A1803F`; tipografia Fraunces/Inter/IBM Plex Mono)

## Estrutura

```
app/
  layout.tsx              → fontes, metadata SEO global
  page.tsx                 → monta a Home
  produto/[slug]/           → página de produto
  categoria/[slug]/         → listagem por categoria
  categorias/                → grid com as 8 categorias
components/
  layout/                  → TopBar, Header, MegaMenu, Footer
  home/                     → Hero, Benefits, Categories, ProductGrid
  product/                  → ProductCard, ProductDetail, BuyButton
  wishlist/                 → WishlistDrawer
lib/
  types.ts                  → tipos (Product tem mlLink)
  utils.ts                   → cn(), formatBRL()
  data/                       → produtos, categorias, menu, opções de folha
  store/wishlist.ts            → favoritos persistentes (Zustand)
```

## Preços

Preço, nota e avaliações continuam ocultos nos cards de produto (só existem como campo nos dados, não aparecem na tela) — o preço de verdade é o que estiver cadastrado no anúncio do Mercado Livre.

## Próximas fases sugeridas

1. Trocar os links placeholder de `mlLink` pelos links reais dos anúncios
2. Produtos das categorias **Linha Praia** e **Linha Linho** (ainda vazias)
3. Busca com autocomplete, filtros de categoria por ambiente
4. Página dedicada de favoritos (`/favoritos`), além do drawer
5. Sitemap.xml, robots.txt e otimização de imagens para Core Web Vitals
