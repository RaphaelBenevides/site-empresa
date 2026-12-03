// Regras dos painéis sob medida (faixas numeradas pra paredes grandes).
//
// >>> AJUSTE AQUI se algum valor mudar — a calculadora da página do
// >>> produto lê tudo daqui.
//
// Como o painel funciona: ele vem em faixas ("Parte 1", "Parte 2"…) em pé,
// uma ao lado da outra, da esquerda pra direita:
//
// - A ALTURA da parede é o comprimento de cada faixa — máximo 4 m
//   (PANEL_MAX_HEIGHT_CM).
// - A LARGURA da parede é dividida em faixas de no máximo 45 cm
//   (PANEL_MAX_STRIP_SIZE_CM). A ÚLTIMA faixa fica com o que sobrar (mais
//   estreita). Ex: parede de 2,5 m de largura × 3 m de altura →
//   5 faixas de 45 cm + 1 de 25 cm = 6 partes, cada uma com 3 m de comprimento.
export const PANEL_MAX_HEIGHT_CM = 400;
export const PANEL_MIN_HEIGHT_CM = 50;
export const PANEL_MAX_STRIP_SIZE_CM = 45;
export const PANEL_MIN_WIDTH_CM = 50;
export const PANEL_MAX_WIDTH_CM = 1000;

export type PanelPlan =
  | { ok: false; reason: "empty" | "too-tall" | "too-short" | "too-narrow" | "too-wide" }
  | {
      ok: true;
      widthCm: number;
      heightCm: number;
      strips: number;
      // largura de cada faixa, da esquerda pra direita — todas no máximo
      // 45 cm; a última pode ser menor
      stripSizesCm: number[];
      areaM2: number;
    };

// Converte o que a pessoa digitou ("3", "3,5", "3.5") em centímetros.
export function metersToCm(input: string): number | null {
  const n = parseFloat(input.trim().replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100);
}

export function computePanelPlan(widthCm: number | null, heightCm: number | null): PanelPlan {
  if (widthCm === null || heightCm === null) return { ok: false, reason: "empty" };
  if (widthCm > PANEL_MAX_WIDTH_CM) return { ok: false, reason: "too-wide" };
  if (widthCm < PANEL_MIN_WIDTH_CM) return { ok: false, reason: "too-narrow" };
  if (heightCm > PANEL_MAX_HEIGHT_CM) return { ok: false, reason: "too-tall" };
  if (heightCm < PANEL_MIN_HEIGHT_CM) return { ok: false, reason: "too-short" };

  const strips = Math.ceil(widthCm / PANEL_MAX_STRIP_SIZE_CM);
  const stripSizesCm = Array.from({ length: strips }, (_, i) =>
    i < strips - 1 ? PANEL_MAX_STRIP_SIZE_CM : widthCm - PANEL_MAX_STRIP_SIZE_CM * (strips - 1)
  );
  return {
    ok: true,
    widthCm,
    heightCm,
    strips,
    stripSizesCm,
    areaM2: Math.round(((widthCm * heightCm) / 10000) * 100) / 100,
  };
}

export function formatCm(cm: number): string {
  const m = cm / 100;
  return `${m.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} m`;
}

export function formatStripCm(cm: number): string {
  return `${cm.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} cm`;
}
