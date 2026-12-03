"use client";

import { useState, useRef } from "react";
import type { MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronRight, ChevronLeft } from "lucide-react";
import { Product } from "@/lib/types";
import { useWishlistStore } from "@/lib/store/wishlist";
import { UNIT_EXAMPLES, SHEETS_PER_UNIT } from "@/lib/data/sheetOptions";
import { SheetSizeGuide } from "./SheetSizeGuide";
import { BuyButton } from "./BuyButton";
import { WhatsAppInlineLink } from "@/components/layout/WhatsAppButton";
import { ProductSpecsLightboxButton } from "./ProductSpecsLightbox";
import {
  PanelPlannerForm,
  PanelStripsGuide,
  DEFAULT_WALL,
  type WallInput,
} from "./PanelPlanner";
import { RollPlannerForm, RollGuide } from "./RollPlanner";
import { cn } from "@/lib/utils";

const badgeConfig: Record<
  NonNullable<Product["badges"]>[number],
  { label: string; className: string }
> = {
  "mais-vendido": { label: "Mais Vendido", className: "bg-ink text-paper" },
  novo: { label: "Novo", className: "bg-forest text-paper" },
  oferta: { label: "Oferta", className: "bg-red-700 text-paper" },
  exclusivo: { label: "Exclusivo", className: "bg-ink text-paper" },
  "entrega-expressa": {
    label: "Entrega Expressa",
    className: "bg-mist text-ink border border-ink/15",
  },
};

export function ProductDetail({ product }: { product: Product }) {
  const favorited = useWishlistStore((s) => s.isFavorited(product.id));
  const toggleItem = useWishlistStore((s) => s.toggleItem);

  // Painéis sob medida (faixas numeradas) têm layout próprio: a galeria
  // mostra a estampa inteira na proporção real e, no lugar dos pacotes de
  // folhas, entra a calculadora de parede.
  const panel = product.panel;
  // Produtos em rolo de tamanho fixo (ex.: Olivia, 0,45 × 3 m): calculadora
  // de rolos no lugar da conta de folhas, e galeria sem corte nas fotos.
  const roll = product.roll;
  const [wall, setWall] = useState<WallInput>(DEFAULT_WALL);

  const hasAppliedShot = product.imageHover !== product.image;
  const galleryImages: { src: string; label: string; ratio?: string }[] = panel
    ? [
        { src: panel.fullImage, label: "Estampa completa" },
        { src: product.imageHover, label: "Aplicado na sala", ratio: panel.ambientRatio },
        ...(product.imageHover2
          ? [{ src: product.imageHover2, label: "Aplicado no quarto", ratio: panel.ambientRatio }]
          : []),
        // O infográfico tem proporção própria (quase quadrada) — `ratio`
        // faz o quadro da galeria se ajustar a ele em vez de cortar.
        ...(panel.howItWorks
          ? [
              {
                src: panel.howItWorks.image,
                label: "Como funciona o painel",
                ratio: `${panel.howItWorks.width} / ${panel.howItWorks.height}`,
              },
            ]
          : []),
      ]
    : roll
    ? [
        { src: product.image, label: "Estampa", ratio: "4 / 5" },
        { src: product.imageHover, label: "Aplicado na sala", ratio: roll.ambientRatio },
        ...(product.imageHover2
          ? [{ src: product.imageHover2, label: "Aplicado no quarto", ratio: roll.ambientRatio }]
          : []),
      ]
    : hasAppliedShot
    ? [
        { src: product.image, label: "Estampa" },
        { src: product.imageHover, label: "Aplicado no ambiente" },
        ...(product.imageHover2
          ? [{ src: product.imageHover2, label: "Aplicado no ambiente" }]
          : []),
      ]
    : [{ src: product.image, label: "Estampa" }];

  const [activeIndex, setActiveIndex] = useState(0);
  const goToImage = (dir: 1 | -1) => {
    setIsZoomed(false);
    setActiveIndex((i) => (i + dir + galleryImages.length) % galleryImages.length);
  };

  // Zoom estilo "lupa": clique alterna entre normal e ampliado, e o ponto
  // ampliado acompanha o mouse enquanto o zoom está ativo.
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const handleImageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  // Em touch, um toque que arrasta (pra navegar na imagem ampliada) também
  // dispara um "click" sintético quando o dedo é levantado — sem essa
  // flag, esse click extra alternava o zoom de volta pra "desligado" toda
  // vez que a pessoa terminava de arrastar, fazendo a imagem "voltar pro
  // centro" sozinha. panningRef marca que o toque atual já moveu o
  // suficiente pra ser um arrasto, não um toque simples.
  const panningRef = useRef(false);

  const handleImageClick = (e: MouseEvent<HTMLDivElement>) => {
    if (panningRef.current) {
      panningRef.current = false;
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
    setIsZoomed((z) => !z);
  };

  // Em celular não existe "mover o mouse" — o equivalente de arrastar pra
  // navegar dentro da imagem ampliada é o dedo se movendo na tela (touch).
  const updateZoomOriginFromPoint = (
    clientX: number,
    clientY: number,
    rect: DOMRect
  ) => {
    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
    });
  };

  const handleImageTouchStart = () => {
    panningRef.current = false;
  };

  const handleImageTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const touch = e.touches[0];
    if (!touch) return;
    panningRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    updateZoomOriginFromPoint(touch.clientX, touch.clientY, rect);
  };

  return (
    <div className="max-w-content mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-[13px] text-ink/50 mb-8">
        <Link href="/" className="hover:text-navy transition-colors">
          Início
        </Link>
        <ChevronRight size={13} />
        <span className="text-ink/70">{product.category}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div>
          <div
            className={cn(
              "relative rounded-sm overflow-hidden bg-mist mb-3",
              !panel && !roll && "aspect-[4/5]"
            )}
            onClick={handleImageClick}
            onMouseMove={handleImageMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
            onTouchStart={handleImageTouchStart}
            onTouchMove={handleImageTouchMove}
            style={{
              touchAction: isZoomed ? "none" : "auto",
              ...(panel
                ? {
                    aspectRatio:
                      galleryImages[activeIndex].ratio ??
                      `${panel.imageWidth} / ${panel.imageHeight}`,
                  }
                : roll
                ? { aspectRatio: galleryImages[activeIndex].ratio ?? "4 / 5" }
                : {}),
            }}
          >
            <Image
              key={galleryImages[activeIndex].src}
              src={galleryImages[activeIndex].src}
              alt={product.name}
              fill
              priority
              className={cn(
                "object-cover transition-transform duration-200 ease-out",
                isZoomed ? "scale-[1.8] cursor-zoom-out" : "cursor-zoom-in"
              )}
              style={{ transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }}
            />

            <div className="absolute left-3 top-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(product);
                }}
                aria-label={favorited ? "Remover dos favoritos" : "Favoritar"}
                className={cn(
                  "w-9 h-9 rounded-full bg-paper shadow-md flex items-center justify-center transition-colors",
                  favorited ? "bg-navy-deep text-paper" : "hover:bg-navy-deep hover:text-paper"
                )}
              >
                <Heart size={16} fill={favorited ? "currentColor" : "none"} />
              </button>
            </div>
            {/* A lupa mostra o guia das folhas de 30x47cm — não se aplica
                aos painéis em faixas. */}
            {!panel && !roll && (
              <div className="absolute right-3 top-3" onClick={(e) => e.stopPropagation()}>
                <ProductSpecsLightboxButton />
              </div>
            )}

            {galleryImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToImage(-1);
                  }}
                  aria-label="Imagem anterior"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy-deep hover:text-paper transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    goToImage(1);
                  }}
                  aria-label="Próxima imagem"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy-deep hover:text-paper transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
          {galleryImages.length > 1 && (
            <div className="flex flex-wrap gap-3">
              {galleryImages.map((img, i) => (
                <button
                  key={img.src}
                  onClick={() => {
                    setIsZoomed(false);
                    setActiveIndex(i);
                  }}
                  className={cn(
                    "relative w-20 h-20 rounded-sm overflow-hidden ring-offset-2 transition-all",
                    activeIndex === i ? "ring-2 ring-navy" : "ring-1 ring-ink/10"
                  )}
                  aria-label={`Ver ${img.label.toLowerCase()}`}
                >
                  <Image src={img.src} alt={img.label} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-[17px] uppercase tracking-widest2 text-gold mb-3">
            {product.category}
          </p>
          <h1 className="font-display text-[32px] leading-tight text-ink mb-4">
            {product.name}
          </h1>

          {/* "novo", "exclusivo", "mais-vendido" e "oferta" ficam escondidos
              por enquanto (pedido do cliente) — não remova do products.ts,
              só filtra aqui na exibição. */}
          {(() => {
            const visibleBadges = product.badges?.filter(
              (b) =>
                b !== "novo" &&
                b !== "exclusivo" &&
                b !== "mais-vendido" &&
                b !== "oferta"
            );
            return (
              visibleBadges &&
              visibleBadges.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {visibleBadges.map((b) => (
                    <span
                      key={b}
                      className={cn(
                        "text-[10px] uppercase tracking-wide px-2.5 py-1 rounded-full",
                        badgeConfig[b].className
                      )}
                    >
                      {badgeConfig[b].label}
                    </span>
                  ))}
                </div>
              )
            );
          })()}

          <p className="text-[15px] text-ink/70 leading-relaxed mb-6 max-w-md">
            {product.description}
          </p>

          {product.environment && product.environment.length > 0 && (
            <div className="mb-6">
              <p className="text-[13px] uppercase tracking-wide text-ink/55 mb-2">
                Fica bem em
              </p>
              <div className="flex flex-wrap gap-2">
                {product.environment.map((env) => (
                  <span
                    key={env}
                    className="text-[14px] border border-navy/25 bg-navy-mist rounded-full px-3 py-1 text-navy"
                  >
                    {env}
                  </span>
                ))}
              </div>
            </div>
          )}

          {panel ? (
            <PanelPlannerForm
              productName={product.name}
              wall={wall}
              onChange={setWall}
            />
          ) : roll ? (
            <RollPlannerForm
              productName={product.name}
              roll={roll}
              wall={wall}
              onChange={setWall}
            />
          ) : (
            <>
          {/* Como escolher a quantidade — a compra acontece no marketplace,
              onde a pessoa escolhe quantas UNIDADES quer (cada unidade = 6
              folhas ≈ 1 m²). Aqui só explicamos a conta. */}
          <div className="mb-6">
            <p className="text-[12px] uppercase tracking-wide text-ink/40 mb-2">
              Como escolher a quantidade
            </p>
            <div className="grid grid-cols-2 gap-3">
              {UNIT_EXAMPLES.map((ex) => (
                <div
                  key={ex.units}
                  className="border border-ink/15 rounded-sm px-4 py-3"
                >
                  <p className="font-display text-[15px] text-ink">
                    {ex.units} {ex.units === 1 ? "unidade" : "unidades"}
                  </p>
                  <p className="text-[13px] text-ink/70">= {ex.sheets} folhas</p>
                  <p className="text-[12px] text-ink/50">
                    representam ≈ {ex.area} de cobertura
                  </p>
                </div>
              ))}
            </div>
            <p className="text-[14px] text-ink/55 mt-2 leading-relaxed">
              No anúncio do marketplace você escolhe a quantidade em unidades: cada
              unidade traz {SHEETS_PER_UNIT} folhas de 30x47 cm e cobre
              aproximadamente 1 m². Cada unidade a mais soma mais {SHEETS_PER_UNIT}{" "}
              folhas e cerca de 1 m².
            </p>
            <p className="text-[14px] text-ink/70 mt-2 leading-relaxed border-l-2 border-gold/60 pl-3">
              <span className="font-medium text-ink">Dica:</span> sempre compre uma
              quantidade de segurança. Recomendamos escolher cerca de 30% a mais do
              que a metragem da sua parede (por exemplo, para 10 m², escolha 13
              unidades), para cobrir recortes, ajustes e possíveis perdas.
            </p>
          </div>
            </>
          )}

          <div className="flex items-center gap-4 mb-6">
            <BuyButton
              productName={product.name}
              mlLink={product.mlLink}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-paper py-3.5 rounded-full text-[14px] tracking-wide transition-colors"
            />

            <button
              onClick={() => toggleItem(product)}
              aria-label={favorited ? "Remover dos favoritos" : "Favoritar"}
              className={cn(
                "w-12 h-12 shrink-0 rounded-full border hairline flex items-center justify-center transition-colors",
                favorited
                  ? "bg-navy text-paper border-navy"
                  : "hover:bg-navy hover:text-paper hover:border-navy"
              )}
            >
              <Heart size={18} fill={favorited ? "currentColor" : "none"} />
            </button>
          </div>

          <WhatsAppInlineLink productName={product.name} />
        </div>
      </div>

      <div className="mt-12">
        {panel ? (
          panel.stripsGuide && (
            <PanelStripsGuide
              image={panel.stripsGuide.image}
              width={panel.stripsGuide.width}
              height={panel.stripsGuide.height}
              alt={panel.stripsGuide.alt}
            />
          )
        ) : roll ? (
          <RollGuide
            roll={roll}
            image={product.image}
            alt={`Exemplo do papel de parede ${product.name} em rolos de ${roll.widthCm} cm de largura colados lado a lado`}
          />
        ) : (
          <SheetSizeGuide />
        )}
      </div>
    </div>
  );
}
