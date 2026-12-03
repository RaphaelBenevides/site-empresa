"use client";

import { useState, useRef } from "react";
import type { MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

// Conteúdo genérico (vale pra qualquer produto do catálogo): tamanho da
// caixa/folha, prova de que não vem em rolo e prova de que não é vinil.
// Mesmas 3 imagens usadas nos anúncios do Mercado Livre.
const SLIDES = [
  {
    src: "/brand/sheet-size-guide.jpg",
    alt: "Papel de parede ZippyWall: cada unidade do anúncio traz 6 folhas de 30x47cm e cobre aproximadamente 1 m². Exemplos: 1 unidade (6 folhas), 2 unidades (12 folhas) e 3 unidades (18 folhas)",
    caption: "Tamanho e embalagem",
  },
  {
    src: "/brand/vem-em-folhas.jpg",
    alt: "O papel de parede ZippyWall vem em uma caixa com folhas individuais de 30x47cm, não em rolo — passo a passo de como aplicar",
    caption: "Vem em folhas, não é rolo",
  },
  {
    src: "/brand/facil-aplicacao.jpg",
    alt: "Fácil aplicação: prepare o local, descole a película protetora, cole aos poucos alisando com um pano ou espátula e finalize pressionando as bordas",
    caption: "Fácil aplicação",
  },
  {
    src: "/brand/nao-e-vinil.jpg",
    alt: "Material autoadesivo exclusivo de fabricação própria ZippyWall — não é vinil, mais resistente e não deforma com umidade",
    caption: "Não é vinil",
  },
];

interface ProductSpecsLightboxButtonProps {
  className?: string;
}

export function ProductSpecsLightboxButton({ className }: ProductSpecsLightboxButtonProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Zoom estilo "lupa", igual ao usado nas fotos do produto: clique alterna
  // entre normal e ampliado, acompanhando o mouse enquanto o zoom está ativo.
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const go = (dir: 1 | -1) => {
    setIsZoomed(false);
    setIndex((i) => (i + dir + SLIDES.length) % SLIDES.length);
  };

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
  // `touch-action: none` fica sempre ativo nesse container porque ele é um
  // modal em tela cheia — bloquear o scroll do fundo enquanto ele está
  // aberto é o comportamento esperado, não um bug.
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

  const slide = SLIDES[index];

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIndex(0);
          setIsZoomed(false);
          setOpen(true);
        }}
        aria-label="Ver tamanho, embalagem e material do papel de parede"
        title="Tamanho, embalagem e material"
        className={
          className ??
          "w-9 h-9 rounded-full bg-paper shadow-md flex items-center justify-center transition-colors hover:bg-navy hover:text-paper"
        }
      >
        <Search size={16} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div
            className="absolute inset-0 bg-ink/80"
            onClick={() => setOpen(false)}
            aria-hidden
          />

          <div className="relative w-full max-w-lg bg-paper rounded-sm shadow-2xl overflow-hidden">
            <button
              onClick={() => setOpen(false)}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-10 w-8 h-8 rounded-full bg-ink/60 text-paper flex items-center justify-center hover:bg-ink transition-colors"
            >
              <X size={16} />
            </button>

            <div
              className="relative aspect-square bg-mist overflow-hidden"
              onClick={handleImageClick}
              onMouseMove={handleImageMouseMove}
              onMouseLeave={() => setIsZoomed(false)}
              onTouchStart={handleImageTouchStart}
              onTouchMove={handleImageTouchMove}
              style={{ touchAction: "none" }}
            >
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                className={cn(
                  "object-contain transition-transform duration-200 ease-out",
                  isZoomed ? "scale-[2] cursor-zoom-out" : "cursor-zoom-in"
                )}
                style={{ transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }}
              />

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Imagem anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy hover:text-paper transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Próxima imagem"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy hover:text-paper transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex items-center justify-between px-5 py-4">
              <p className="font-display text-[15px] text-ink">{slide.caption}</p>
              <div className="flex items-center gap-1.5">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.src}
                    onClick={() => {
                      setIsZoomed(false);
                      setIndex(i);
                    }}
                    aria-label={`Ver ${s.caption}`}
                    className={cn(
                      "w-1.5 h-1.5 rounded-full transition-colors",
                      i === index ? "bg-navy" : "bg-ink/20"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
