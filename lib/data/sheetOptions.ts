// As folhas de 30x47 cm são vendidas por UNIDADE no anúncio do marketplace:
// cada unidade traz 6 folhas e cobre aproximadamente 1 m². A pessoa escolhe
// quantas unidades quer lá. Estes exemplos só explicam isso na página do
// produto (não há seleção aqui — a compra acontece no marketplace).
export const SHEETS_PER_UNIT = 6;

export interface UnitExample {
  units: number;
  sheets: number;
  area: string;
}

export const UNIT_EXAMPLES: UnitExample[] = [
  { units: 1, sheets: 1 * SHEETS_PER_UNIT, area: "1 m²" },
  { units: 2, sheets: 2 * SHEETS_PER_UNIT, area: "2 m²" },
];
