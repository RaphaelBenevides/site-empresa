"use client";

import Image from "next/image";
import { MessageCircle, Ruler } from "lucide-react";
import { buildWhatsAppLink } from "@/components/layout/WhatsAppButton";
import {
  PANEL_MAX_HEIGHT_CM,
  PANEL_MIN_HEIGHT_CM,
  PANEL_MIN_WIDTH_CM,
  PANEL_MAX_WIDTH_CM,
  PANEL_MAX_STRIP_SIZE_CM,
  computePanelPlan,
  formatCm,
  formatStripCm,
  metersToCm,
} from "@/lib/data/panelConfig";
import { cn } from "@/lib/utils";

export interface WallInput {
  width: string; // metros, como a pessoa digitou ("3", "3,5")
  height: string;
}

export const DEFAULT_WALL: WallInput = { width: "4", height: "2,6" };

function usePlan(wall: WallInput) {
  return computePanelPlan(metersToCm(wall.width), metersToCm(wall.height));
}

const ERRORS: Record<string, string> = {
  empty: "Digite a largura e a altura da parede (em metros) para calcular.",
  "too-wide": `Para larguras acima de ${formatCm(PANEL_MAX_WIDTH_CM)}, fale com a gente no WhatsApp.`,
  "too-narrow": `A largura mínima é ${formatCm(PANEL_MIN_WIDTH_CM)}.`,
  "too-tall": `A altura máxima do painel é ${formatCm(PANEL_MAX_HEIGHT_CM)} (é a altura de cada faixa). Para paredes mais altas, fale com a gente no WhatsApp.`,
  "too-short": `A altura mínima é ${formatCm(PANEL_MIN_HEIGHT_CM)}.`,
};

// ---------------------------------------------------------------------------
// Formulário: largura × altura da parede + resultado (nº de partes e m²).
// ---------------------------------------------------------------------------
export function PanelPlannerForm({
  productName,
  wall,
  onChange,
}: {
  productName: string;
  wall: WallInput;
  onChange: (w: WallInput) => void;
}) {
  const plan = usePlan(wall);

  const whatsappMessage = plan.ok
    ? `Olá! Tenho interesse no ${productName}. Minha parede tem ${formatCm(plan.widthCm)} de largura por ${formatCm(plan.heightCm)} de altura (${plan.strips} ${plan.strips === 1 ? "parte" : "partes"}). Podem me ajudar?`
    : `Olá! Tenho interesse no ${productName} e gostaria de falar sobre o tamanho da minha parede.`;

  return (
    <div className="mb-6">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 mb-2 flex items-center gap-1.5">
        <Ruler size={13} /> Tamanho da sua parede
      </p>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="block text-[13px] text-ink/60 mb-1">
            Largura (metros)
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={wall.width}
            onChange={(e) => onChange({ ...wall, width: e.target.value })}
            placeholder="ex: 4"
            aria-label="Largura da parede em metros"
            className="w-full border border-ink/15 rounded-sm px-4 py-3 text-[16px] text-ink bg-paper focus:outline-none focus:border-navy transition-colors"
          />
        </label>
        <label className="block">
          <span className="block text-[13px] text-ink/60 mb-1">
            Altura (máx. {formatCm(PANEL_MAX_HEIGHT_CM)})
          </span>
          <input
            type="text"
            inputMode="decimal"
            value={wall.height}
            onChange={(e) => onChange({ ...wall, height: e.target.value })}
            placeholder="ex: 2,6"
            aria-label="Altura da parede em metros"
            className="w-full border border-ink/15 rounded-sm px-4 py-3 text-[16px] text-ink bg-paper focus:outline-none focus:border-navy transition-colors"
          />
        </label>
      </div>

      {plan.ok ? (
        <div className="mt-3 border border-navy/20 bg-navy-mist rounded-sm px-4 py-3">
          <p className="font-display text-[18px] text-ink">
            {plan.strips} {plan.strips === 1 ? "parte" : "partes"}{" "}
            <span className="text-ink/50 text-[15px]">
              · {plan.areaM2.toLocaleString("pt-BR")} m² de cobertura
            </span>
          </p>
          <p className="text-[13px] text-ink/60 mt-1 leading-relaxed">
            Parede de {formatCm(plan.widthCm)} de largura × {formatCm(plan.heightCm)} de
            altura. {plan.strips > 1 ? "Cada faixa tem " : "A faixa tem "}
            {formatCm(plan.heightCm)} de altura por{" "}
            {formatStripCm(plan.stripSizesCm[0])} de largura
            {plan.stripSizesCm[plan.strips - 1] < plan.stripSizesCm[0]
              ? `, e a última (Parte ${plan.strips}) tem ${formatStripCm(plan.stripSizesCm[plan.strips - 1])} de largura`
              : ""}
            . Elas vão da Parte 1 (à esquerda) à Parte {plan.strips} (à direita) — você
            cola uma ao lado da outra e a estampa se encaixa.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-[13px] text-ink/60 border border-ink/10 bg-mist/60 rounded-sm px-4 py-3 leading-relaxed">
          {ERRORS[plan.reason]}
        </p>
      )}

      <p className="text-[13px] text-ink/55 mt-2 leading-relaxed">
        Esse painel é feito sob medida. Ao finalizar no anúncio do marketplace (ou
        pelo WhatsApp), informe a largura e a altura exatas da sua parede.
      </p>

      <a
        href={buildWhatsAppLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-2 text-[15px] text-forest hover:text-forest-deep transition-colors"
      >
        <MessageCircle size={15} strokeWidth={1.75} />
        Combinar o tamanho pelo WhatsApp
      </a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Guia pronto: imagem explicativa com a estampa dividida em Parte 1…N e as
// medidas escritas. Em tela estreita ela mantém uma largura legível e rola na
// horizontal (mesmo esquema da imagem das caixas de folhas), porque o texto
// da imagem fica pequeno demais se só encolher pra caber.
// ---------------------------------------------------------------------------
export function PanelStripsGuide({
  image,
  width,
  height,
  alt,
}: {
  image: string;
  width: number;
  height: number;
  alt: string;
}) {
  return (
    <div className="border hairline rounded-sm overflow-hidden bg-mist/40">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 px-5 pt-5">
        Como o painel vem — em faixas numeradas
      </p>
      <div className="px-5 pb-5 pt-3">
        <div className="overflow-x-auto">
          <Image
            src={image}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-[680px] max-w-none sm:w-full"
          />
        </div>
        <p className="mt-2 text-[11px] text-ink/40 sm:hidden">
          Arraste para o lado para ver a imagem inteira →
        </p>
        <p className="text-[16px] sm:text-[18px] font-bold text-ink mt-4 leading-relaxed">
          Exemplo ilustrativo. As medidas do seu painel são calculadas pelo tamanho da
          parede que você informar.
        </p>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Prévia: a estampa "cortada" nas faixas numeradas, proporcional à parede.
// (Não está em uso no momento — a página mostra o PanelStripsGuide acima.)
// ---------------------------------------------------------------------------
export function PanelStripsPreview({
  image,
  imageWidth,
  imageHeight,
  alt,
  wall,
}: {
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
  wall: WallInput;
}) {
  const plan = usePlan(wall);

  return (
    <div className="border hairline rounded-sm overflow-hidden bg-mist/40">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 px-5 pt-5">
        Como o painel vem — em faixas numeradas
      </p>

      <div className="px-5 pb-5 pt-3">
        {plan.ok ? (
          <>
            {/* Container com a proporção real da parede (limitada pra prévia
                não ficar minúscula/gigante em medidas extremas). A estampa
                preenche a parede inteira, e as linhas mostram onde uma
                faixa termina e a próxima começa. */}
            <div
              className="relative mx-auto w-full overflow-hidden rounded-sm bg-mist"
              style={{
                aspectRatio: `${Math.min(Math.max(plan.widthCm / plan.heightCm, 0.5), 4)}`,
                // limita a largura pra a prévia manter a proporção da
                // parede em vez de esticar quando ela é alta e estreita.
                maxWidth: `calc(70vh * ${Math.min(Math.max(plan.widthCm / plan.heightCm, 0.5), 4)})`,
              }}
            >
              <Image
                src={image}
                alt={alt}
                width={imageWidth}
                height={imageHeight}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 flex flex-row">
                {plan.stripSizesCm.map((size, i) => (
                  <div
                    key={i}
                    className={cn(
                      "relative h-full flex items-start justify-center pt-2",
                      i > 0 && "border-l-2 border-dashed border-paper/90"
                    )}
                    style={{ width: `${(size / plan.widthCm) * 100}%` }}
                  >
                    {(plan.strips <= 24 || i === 0 || (i + 1) % 5 === 0) && (
                      <span className="bg-ink/70 text-paper text-[10px] sm:text-[11px] tracking-wide px-1.5 sm:px-2 py-0.5 rounded-full whitespace-nowrap">
                        {plan.strips <= 20 ? `Parte ${i + 1}` : i + 1}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[13px] text-ink/55 mt-3 leading-relaxed">
              Prévia ilustrativa para uma parede de {formatCm(plan.widthCm)} ×{" "}
              {formatCm(plan.heightCm)}, dividida em {plan.strips}{" "}
              {plan.strips === 1 ? "faixa" : "faixas"} de até{" "}
              {formatStripCm(PANEL_MAX_STRIP_SIZE_CM)} de largura
              {plan.stripSizesCm[plan.strips - 1] < PANEL_MAX_STRIP_SIZE_CM
                ? ` (a última, Parte ${plan.strips}, é menor: ${formatStripCm(plan.stripSizesCm[plan.strips - 1])})`
                : ""}
              . O enquadramento final da estampa é ajustado ao tamanho da sua parede.
            </p>
          </>
        ) : (
          <>
            <div className="relative w-full overflow-hidden rounded-sm bg-mist">
              <Image
                src={image}
                alt={alt}
                width={imageWidth}
                height={imageHeight}
                className="h-auto w-full"
              />
            </div>
            <p className="text-[13px] text-ink/55 mt-3 leading-relaxed">
              Informe o tamanho da sua parede acima para ver como a estampa se divide
              em faixas numeradas (Parte 1, Parte 2, Parte 3…).
            </p>
          </>
        )}
      </div>
    </div>
  );
}
