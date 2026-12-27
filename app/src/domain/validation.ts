/** Input validation (M-01, SRS 4.2.4): nutrients numeric and ≥ 0, mass > 0 g. */

export type ValidationResult = { ok: true; value: number } | { ok: false; message: string };

/** Plain decimal number with comma or dot, e.g. "12", "12,5", "12.5". */
const DECIMAL = /^\d+(?:[.,]\d+)?$/;
/** "1.234" means 1234 in German but would parse as 1.234 – reject instead of guessing. */
const THOUSANDS_DOT = /^[1-9]\d{0,2}(?:\.\d{3})+(?:,\d+)?$/;
/** Hyphen or typographic minus (U+2212) followed by a number. */
const NEGATIVE = /^[-\u2212]\s*\d/;

function parseDecimal(input: string): ValidationResult {
  const text = input.trim();
  if (text === '') {
    return { ok: false, message: 'Bitte gib einen Wert ein.' };
  }
  if (NEGATIVE.test(text)) {
    return { ok: false, message: 'Der Wert darf nicht negativ sein.' };
  }
  if (THOUSANDS_DOT.test(text)) {
    return { ok: false, message: 'Bitte gib die Zahl ohne Tausenderpunkt ein, z. B. 1234.' };
  }
  const value = DECIMAL.test(text) ? Number(text.replace(',', '.')) : NaN;
  if (!Number.isFinite(value)) {
    return { ok: false, message: 'Bitte gib eine Zahl ein, z. B. 12,5.' };
  }
  return { ok: true, value };
}

/** Energy (kcal) or macronutrient (g): numeric and ≥ 0. */
export function parseNutrientValue(input: string): ValidationResult {
  return parseDecimal(input);
}

/** Mass in g: numeric and > 0. */
export function parseMass(input: string): ValidationResult {
  const result = parseDecimal(input);
  if (result.ok && result.value === 0) {
    return { ok: false, message: 'Das Gewicht muss größer als 0 g sein.' };
  }
  return result;
}
