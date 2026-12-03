// Regras dos produtos vendidos em ROLO de tamanho fixo (ex.: Olivia, rolo de
// 0,45 m de largura × 3 m de comprimento).
//
// Como funciona: cada rolo é colado em pé (na vertical), um ao lado do outro,
// da esquerda pra direita:
//
// - O COMPRIMENTO do rolo (3 m) é a altura que ele cobre. Paredes até 3 m de
//   altura usam 1 rolo na vertical; o que passar da parede é cortado.
// - A LARGURA da parede é dividida pela largura do rolo (0,45 m), arredondando
//   pra cima. Ex: parede de 2,70 m de largura → 6 rolos.
export const ROLL_MIN_WIDTH_CM = 20;
export const ROLL_MAX_WIDTH_CM = 1000;
export const ROLL_MIN_HEIGHT_CM = 50;

export type RollPlan =
  | { ok: false; reason: "empty" | "too-tall" | "too-short" | "too-narrow" | "too-wide" }
  | {
      ok: true;
      widthCm: number;
      heightCm: number;
      rolls: number;
      // largura total coberta pelos rolos (rolls × largura do rolo)
      coveredWidthCm: number;
      // metragem total dos rolos (rolls × largura × comprimento)
      rollsAreaM2: number;
    };

export function computeRollPlan(
  widthCm: number | null,
  heightCm: number | null,
  roll: { widthCm: number; lengthCm: number }
): RollPlan {
  if (widthCm === null || heightCm === null) return { ok: false, reason: "empty" };
  if (widthCm > ROLL_MAX_WIDTH_CM) return { ok: false, reason: "too-wide" };
  if (widthCm < ROLL_MIN_WIDTH_CM) return { ok: false, reason: "too-narrow" };
  if (heightCm > roll.lengthCm) return { ok: false, reason: "too-tall" };
  if (heightCm < ROLL_MIN_HEIGHT_CM) return { ok: false, reason: "too-short" };

  const rolls = Math.ceil(widthCm / roll.widthCm);
  return {
    ok: true,
    widthCm,
    heightCm,
    rolls,
    coveredWidthCm: rolls * roll.widthCm,
    rollsAreaM2: Math.round(((rolls * roll.widthCm * roll.lengthCm) / 10000) * 100) / 100,
  };
}
