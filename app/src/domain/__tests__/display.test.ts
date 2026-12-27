import { roundEnergy, roundGrams } from '../display';

describe('rounding for display (SRS 4.2.1)', () => {
  it.each([
    [0, 0],
    [444.9, 440],
    [445, 450],
    [516, 520],
    [696, 700],
  ])('roundEnergy(%p) = %p (10 kcal steps)', (kcal, expected) => {
    expect(roundEnergy(kcal)).toBe(expected);
  });

  it.each([
    [0.4, 0],
    [12.5, 13],
    [249.6, 250],
  ])('roundGrams(%p) = %p (1 g steps)', (g, expected) => {
    expect(roundGrams(g)).toBe(expected);
  });
});
