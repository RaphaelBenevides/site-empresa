![ZippyWall — página inicial do site](app/opengraph-image.png)

# ZippyWall — Site e Catálogo Digital de Papel de Parede

🌐 **No ar:** [zippywall.com.br](https://zippywall.com.br)

Site comercial e catálogo digital que desenvolvi sozinho, de ponta a ponta, para a empresa onde trabalho (Poliméricos Brasil). A pessoa navega pelos produtos, vê cada estampa aplicada em ambientes reais e compra direto pelo anúncio no Mercado Livre.

**Tecnologias:** Next.js (App Router) · React · TypeScript · Tailwind CSS · Zustand · publicado na Hostinger

**Destaques do projeto**
- Catálogo com categorias, coleções, ambientes e busca
- Página de produto com galeria, zoom na imagem e botão de compra integrado ao Mercado Livre
- Favoritos salvos no navegador (Zustand + localStorage)
- SEO com metadata, Open Graph e JSON-LD (schema.org)
- Desenvolvimento assistido por IA (Claude e ChatGPT) para gerar, revisar e depurar código

Autor: **Raphael Benevides** — [LinkedIn](https://www.linkedin.com/in/raphael-benevides) · Estudante de Engenharia de Software (FIAP)

---

## Detalhes técnicos

E-commerce premium de papel de parede, construído com Next.js 15 (App Router), TypeScript, Tailwind CSS e Zustand.

## Modelo do site

O ZippyWall funciona como **vitrine/catálogo** — a pessoa navega pelos produtos, vê fotos aplicadas em ambientes reais, escolhe o pacote de folhas, mas a **compra em si acontece no Mercado Livre**. Não há carrinho, checkout, login ou processamento de pagamento no site.

Cada produto tem um link (`mlLink`, em `lib/data/products.ts`). Ao clicar em "Comprar", a pessoa é redirecionada para o anúncio no Mercado Livre, em uma nova aba.

## Como rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## O que já está pronto

- **Header** com logo, busca centralizada e favoritos
- **Mega Menu** completo (Categorias, Estilos, Ambientes, Coleções), com drawer mobile
- **Hero** com amostras em destaque por ambiente
- **ProductCard**: troca de imagem no hover, badges, botão "Comprar" e favoritar
- **Página de Produto** (`/produto/[slug]`): galeria com foto aplicada no ambiente, calculadora de rolos/painéis, botão "Comprar" e favoritar
- **Favoritos**: lista persistente no navegador (`lib/store/wishlist.ts`, Zustand + localStorage)
- **Footer** institucional e páginas de ajuda, políticas e institucional
- JSON-LD (`schema.org/Store`) + Open Graph + metadata SEO no `layout.tsx`
- Design tokens em `tailwind.config.ts`

## Estrutura

```
app/           → páginas (home, produto, categoria, coleção, ambiente, busca, ajuda)
components/    → layout, home, product, wishlist
lib/           → tipos, dados dos produtos, busca e store de favoritos
public/        → imagens da marca, produtos e ambientes
```
