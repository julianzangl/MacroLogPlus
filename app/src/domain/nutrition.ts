/**
 * Nutrition calculations (M-02, M-05, HLD 2.2 "Anwendungslogik").
 * Test cases: TS-01 (daily sum), TS-02 (portion factor 1.5 × 400 kcal = 600 kcal).
 * Results are never rounded here – rounding happens only for display (SRS 4.2.1).
 */
import type { DiaryEntry, Dish, DishBasis, Nutrients } from './types';

function scale(nutrients: Nutrients, factor: number): Nutrients {
  return {
    energyKcal: nutrients.energyKcal * factor,
    fatG: nutrients.fatG * factor,
    carbsG: nutrients.carbsG * factor,
    proteinG: nutrients.proteinG * factor,
  };
}

/** Guards against programming errors; user input is checked in validation.ts. */
function assertScalable(dish: Dish, basis: DishBasis, amount: number): void {
  if (dish.basis !== basis) {
    throw new Error(`expected a dish with basis ${basis}, got ${dish.basis}`);
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new RangeError('amount must be a finite number > 0');
  }
}

/** Nutrients of a dish logged with a portion factor (basis per_portion, FR-02, TS-02). */
export function scaleByPortion(dish: Dish, factor: number): Nutrients {
  assertScalable(dish, 'per_portion', factor);
  return scale(dish, factor);
}

/** Nutrients of a dish logged with a gram amount (basis per_100g, FR-02). */
export function scaleByGrams(dish: Dish, grams: number): Nutrients {
  assertScalable(dish, 'per_100g', grams);
  return scale(dish, grams / 100);
}

/**
 * Daily totals – computed on demand, never stored (HLD 4.3, FR-05, TS-01).
 * Expects the entries of a single day; selecting the day is up to the caller.
 */
export function dailyTotals(entries: readonly DiaryEntry[]): Nutrients {
  const totals: Nutrients = { energyKcal: 0, fatG: 0, carbsG: 0, proteinG: 0 };
  for (const entry of entries) {
    totals.energyKcal += entry.energyKcal;
    totals.fatG += entry.fatG;
    totals.carbsG += entry.carbsG;
    totals.proteinG += entry.proteinG;
  }
  return totals;
}
