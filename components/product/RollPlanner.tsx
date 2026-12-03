"use client";

import Image from "next/image";
import { MessageCircle, Ruler } from "lucide-react";
import { buildWhatsAppLink } from "@/components/layout/WhatsAppButton";
import {
  ROLL_MAX_WIDTH_CM,
  ROLL_MIN_HEIGHT_CM,
  ROLL_MIN_WIDTH_CM,
  computeRollPlan,
} from "@/lib/data/rollConfig";
import { formatCm, metersToCm } from "@/lib/data/panelConfig";
import type { WallInput } from "./PanelPlanner";
import type { Product } from "@/lib/types";

type Roll = NonNullable<Product["roll"]>;

function rollSize(roll: Roll) {
  return `${formatCm(roll.widthCm)} × ${formatCm(roll.lengthCm)}`.replace(/ m /g, " ");
}

// ---------------------------------------------------------------------------
// Calculadora: largura × altura da parede → quantos rolos comprar.
// ---------------------------------------------------------------------------
export function RollPlannerForm({
  productName,
  roll,
  wall,
  onChange,
}: {
  productName: string;
  roll: Roll;
  wall: WallInput;
  onChange: (w: WallInput) => void;
}) {
  const plan = computeRollPlan(metersToCm(wall.width), metersToCm(wall.height), roll);

  const errors: Record<string, string> = {
    empty: "Digite a largura e a altura da parede (em metros) para calcular.",
    "too-wide": `Para larguras acima de ${formatCm(ROLL_MAX_WIDTH_CM)}, fale com a gente no WhatsApp.`,
    "too-narrow": `A largura mínima é ${formatCm(ROLL_MIN_WIDTH_CM)}.`,
    "too-tall": `Cada rolo tem ${formatCm(roll.lengthCm)} de comprimento, que é a altura que ele cobre. Para paredes mais altas, fale com a gente no WhatsApp.`,
    "too-short": `A altura mínima é ${formatCm(ROLL_MIN_HEIGHT_CM)}.`,
  };

  const whatsappMessage = plan.ok
    ? `Olá! Tenho interesse no ${productName}. Minha parede tem ${formatCm(plan.widthCm)} de largura por ${formatCm(plan.heightCm)} de altura (${plan.rolls} ${plan.rolls === 1 ? "rolo" : "rolos"}). Podem me ajudar?`
    : `Olá! Tenho interesse no ${productName} e gostaria de falar sobre quantos rolos preciso para a minha parede.`;

  return (
    <div className="mb-6">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 mb-2 flex items-center gap-1.5">
        <Ruler size={13} /> Quantos rolos eu preciso?
      </p>

      <p className="text-[14px] text-ink/70 leading-relaxed mb-3">
        Cada rolo mede <strong className="font-semibold text-ink">{rollSize(roll)}</strong>{" "}
        (largura × comprimento) e cobre {formatCm(roll.widthCm)} de largura da parede, do
        teto ao rodapé, em paredes de até {formatCm(roll.lengthCm)} de altura. Informe o
        tamanho da sua parede que a gente calcula a quantidade.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="block text-[13px] text-ink/60 mb-1">Largura (metros)</span>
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
            Altura (máx. {formatCm(roll.lengthCm)})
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
            {plan.rolls} {plan.rolls === 1 ? "rolo" : "rolos"}{" "}
            <span className="text-ink/50 text-[15px]">
              · de {rollSize(roll)} cada
            </span>
          </p>
          <p className="text-[13px] text-ink/60 mt-1 leading-relaxed">
            Parede de {formatCm(plan.widthCm)} de largura × {formatCm(plan.heightCm)} de
            altura: {plan.rolls} {plan.rolls === 1 ? "rolo cobre" : "rolos lado a lado cobrem"}{" "}
            {formatCm(plan.coveredWidthCm)} de largura.
            {plan.coveredWidthCm > plan.widthCm
              ? " A sobra do último rolo você corta na lateral."
              : ""}
            {plan.heightCm < roll.lengthCm
              ? ` Como a parede tem menos de ${formatCm(roll.lengthCm)} de altura, você corta o que passar.`
              : ""}
          </p>
        </div>
      ) : (
        <p className="mt-3 text-[13px] text-ink/60 border border-ink/10 bg-mist/60 rounded-sm px-4 py-3 leading-relaxed">
          {errors[plan.reason]}
        </p>
      )}

      <p className="text-[14px] text-ink/70 mt-3 leading-relaxed border-l-2 border-gold/60 pl-3">
        <span className="font-medium text-ink">Dica:</span> se a sua parede tiver
        recortes (portas, janelas, tomadas) ou se for a sua primeira aplicação, vale
        levar 1 rolo a mais de segurança.
      </p>

      <p className="text-[13px] text-ink/55 mt-2 leading-relaxed">
        No anúncio do Mercado Livre, escolha a quantidade de rolos que você calculou.
      </p>

      <a
        href={buildWhatsAppLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-2 text-[15px] text-forest hover:text-forest-deep transition-colors"
      >
        <MessageCircle size={15} strokeWidth={1.75} />
        Tirar dúvidas sobre quantos rolos eu preciso
      </a>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Bloco "Como o rolo funciona": exemplo ilustrado + passo a passo.
// ---------------------------------------------------------------------------
const EXAMPLE_ROLLS = 6;

export function RollGuide({
  roll,
  image,
  alt,
}: {
  roll: Roll;
  image: string;
  alt: string;
}) {
  const exampleWidthCm = EXAMPLE_ROLLS * roll.widthCm;

  return (
    <div className="border hairline rounded-sm overflow-hidden bg-mist/40">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 px-5 pt-5">
        Como o rolo funciona
      </p>

      <div className="px-5 pb-5 pt-3 grid md:grid-cols-2 gap-8 items-start">
        <div>
          <p className="text-[15px] font-semibold text-ink mb-3">
            Parede de {formatCm(exampleWidthCm)} de largura × {formatCm(roll.lengthCm)} de
            altura = {EXAMPLE_ROLLS} rolos
          </p>
          <div className="flex items-stretch gap-3">
            <div className="flex items-center">
              <span
                className="text-[12px] font-medium text-ink/60 whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                {formatCm(roll.lengthCm)} de altura
              </span>
            </div>
            <div className="flex-1 max-w-[380px]">
              <div
                className="relative w-full overflow-hidden rounded-sm bg-mist"
                style={{ aspectRatio: `${exampleWidthCm} / ${roll.lengthCm}` }}
              >
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
                <div className="absolute inset-0 flex flex-row">
                  {Array.from({ length: EXAMPLE_ROLLS }, (_, i) => (
                    <div
                      key={i}
                      className={
                        "relative h-full flex-1 flex items-start justify-center pt-2" +
                        (i > 0 ? " border-l-2 border-dashed border-paper/90" : "")
                      }
                    >
                      <span className="bg-ink/75 text-paper text-[10px] sm:text-[11px] tracking-wide px-1.5 py-0.5 rounded-full whitespace-nowrap">
                        Rolo {i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-center text-[12px] font-medium text-ink/60 mt-1.5">
                {EXAMPLE_ROLLS} rolos de {formatCm(roll.widthCm)} = {formatCm(exampleWidthCm)} de largura
              </p>
            </div>
          </div>
        </div>

        <ol className="space-y-3 text-[14px] text-ink/75 leading-relaxed list-none">
          {[
            [
              "Meça a parede",
              `Anote a largura e a altura em metros. Cada rolo tem ${formatCm(roll.widthCm)} de largura e ${formatCm(roll.lengthCm)} de comprimento.`,
            ],
            [
              "Calcule os rolos",
              `Divida a largura da parede por ${formatCm(roll.widthCm)} e arredonde para cima. Exemplo: ${formatCm(exampleWidthCm)} ÷ ${formatCm(roll.widthCm)} = ${EXAMPLE_ROLLS} rolos. É só usar a calculadora acima.`,
            ],
            [
              "Compre a quantidade",
              "No anúncio do Mercado Livre, escolha a quantidade de rolos.",
            ],
            [
              "Cole um ao lado do outro",
              `Cada rolo é colado em pé, do teto ao rodapé, começando por um canto da parede. Os rolos seguintes vão ao lado, alinhando bem as bordas. Se a parede for mais baixa que ${formatCm(roll.lengthCm)}, corte o que sobrar.`,
            ],
          ].map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-paper text-[12px]">
                {i + 1}
              </span>
              <span>
                <span className="block font-semibold text-ink">{title}</span>
                {text}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <p className="px-5 pb-5 text-[16px] sm:text-[18px] font-bold text-ink leading-relaxed">
        Exemplo ilustrativo. A quantidade de rolos da sua parede é calculada pelo tamanho
        que você informar.
      </p>
    </div>
  );
}
