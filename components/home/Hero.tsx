"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const swatches = [
  {
    id: "escritorio",
    slug: "linear-prime",
    label: "Linear Prime",
    image: "/products/linear-prime.jpg",
  },
  {
    id: "quarto",
    slug: "trepadeira-azul-serena",
    label: "Trepadeira Azul Serena",
    image: "/products/trepadeira-azul-serena.jpg",
  },
  {
    id: "lavabo",
    slug: "azulejo-coimbra",
    label: "Azulejo Coimbra",
    image: "/products/azulejo-coimbra.jpg",
  },
  {
    id: "sala",
    slug: "aves-do-paraiso",
    label: "Aves do Paraíso",
    image: "/products/aves-do-paraiso.jpg",
  },
  {
    id: "painel",
    slug: "painel-jardim-magnolias-cerejeiras",
    label: "Painel Magnólias e Cerejeiras",
    image: "/products/painel-jardim-magnolias-cerejeiras.jpg",
  },
  {
    id: "quarto2",
    slug: "papel-de-parede-olivia",
    label: "Olivia",
    image: "/products/olivia.jpg",
  },
];

const AUTOPLAY_MS = 4500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSwatch = swatches[activeIndex];

  // Zoom estilo "lupa", igual à página de produto: clique alterna entre
  // normal e ampliado, acompanhando o mouse enquanto o zoom está ativo.
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const restartAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % swatches.length);
    }, AUTOPLAY_MS);
  }, []);

  useEffect(() => {
    restartAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [restartAutoplay]);

  const goTo = (index: number) => {
    setIsZoomed(false);
    setActiveIndex((index + swatches.length) % swatches.length);
    restartAutoplay();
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
    <section className="max-w-content mx-auto px-6 pt-10 pb-20 grid lg:grid-cols-12 gap-10 items-center">
      <div className="lg:col-span-6 order-2 lg:order-1">
        <p className="font-display italic font-semibold text-gold text-[17px] tracking-wide mb-4">
          Curadoria premium desde a escolha da textura
        </p>
        <h1 className="font-display text-[44px] sm:text-[56px] leading-[1.05] tracking-tightest text-ink mb-6">
          Paredes que contam
          <br />a história do seu <span className="italic">projeto</span>
        </h1>
        <p className="text-ink/60 text-[16px] leading-relaxed max-w-md mb-8">
          Papéis de parede importados e exclusivos, testados em obras de alto
          padrão. Escolha a textura ao lado como se estivesse folheando nosso
          catálogo físico de amostras.
        </p>

        <div className="flex items-center gap-4 mb-10">
          <a
            href="#colecoes"
            className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-paper px-7 py-3.5 rounded-full text-[14px] tracking-wide transition-colors duration-300"
          >
            Explorar coleção <ArrowRight size={16} />
          </a>
          <Link
            href="/categorias"
            className="text-[14px] border-b border-ink/30 hover:border-navy hover:text-navy transition-colors pb-0.5"
          >
            Ver categorias
          </Link>
        </div>

        {/* Signature element: physical sample-book swatches */}
        <div>
          <p className="font-mono text-[11px] tracking-widest2 uppercase text-ink/40 mb-3">
            Amostras em destaque
          </p>
          <div className="flex gap-3">
            {swatches.map((s, i) => (
              <Link
                key={s.id}
                href={`/produto/${s.slug}`}
                onMouseEnter={() => setActiveIndex(i)}
                className={cn(
                  "group relative w-16 h-16 rounded-full overflow-hidden ring-offset-2 transition-all duration-300 block",
                  activeIndex === i
                    ? "ring-2 ring-navy scale-110"
                    : "ring-1 ring-ink/10 hover:scale-105"
                )}
                aria-label={`Ver produto ${s.label}`}
              >
                <Image src={s.image} alt={s.label} fill className="object-cover" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 order-1 lg:order-2 relative">
        <div
          className="relative aspect-[4/5] rounded-sm overflow-hidden"
          onClick={handleImageClick}
          onMouseMove={handleImageMouseMove}
          onMouseLeave={() => setIsZoomed(false)}
          onTouchStart={handleImageTouchStart}
          onTouchMove={handleImageTouchMove}
          style={{ touchAction: isZoomed ? "none" : "auto" }}
        >
          <Image
            key={activeSwatch.id}
            src={activeSwatch.image}
            alt={activeSwatch.label}
            fill
            priority
            className={cn(
              "object-cover animate-[fadeIn_0.6s_ease] transition-transform duration-200 ease-out",
              isZoomed ? "scale-[1.8] cursor-zoom-out" : "cursor-zoom-in"
            )}
            style={{ transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%` }}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(activeIndex - 1);
            }}
            aria-label="Amostra anterior"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy-deep hover:text-paper transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              goTo(activeIndex + 1);
            }}
            aria-label="Próxima amostra"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-paper/90 shadow-md flex items-center justify-center hover:bg-navy-deep hover:text-paper transition-colors"
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="absolute bottom-6 left-6 bg-paper/90 backdrop-blur px-5 py-3 rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display italic text-[15px] text-ink">
              {activeSwatch.label}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
