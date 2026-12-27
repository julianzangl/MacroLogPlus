import { dailyTotals, scaleByGrams, scaleByPortion } from '../nutrition';
import type { DiaryEntry, Dish } from '../types';

const dish: Dish = {
  id: 1,
  name: 'Linsencurry',
  basis: 'per_portion',
  favorite: false,
  energyKcal: 400,
  fatG: 10,
  carbsG: 50,
  proteinG: 20,
};

const entry: DiaryEntry = {
  id: 1,
  name: 'Porridge',
  eatenAt: '2026-12-27T08:00:00Z',
  meal: 'breakfast',
  source: 'manual',
  energyKcal: 450,
  fatG: 12,
  carbsG: 60,
  proteinG: 15,
};

describe('dailyTotals', () => {
  it('TS-01: manual entry with 450 kcal shows up in the daily total', () => {
    expect(dailyTotals([entry])).toEqual({ energyKcal: 450, fatG: 12, carbsG: 60, proteinG: 15 });
  });

  it('sums all nutrients over several entries', () => {
    const second: DiaryEntry = {
      ...entry,
      id: 2,
      energyKcal: 200.5,
      fatG: 3,
      carbsG: 20,
      proteinG: 5,
    };
    expect(dailyTotals([entry, second])).toEqual({
      energyKcal: 650.5,
      fatG: 15,
      carbsG: 80,
      proteinG: 20,
    });
  });

  it('is zero for a day without entries', () => {
    expect(dailyTotals([])).toEqual({ energyKcal: 0, fatG: 0, carbsG: 0, proteinG: 0 });
  });
});

describe('scaleByPortion', () => {
  it('TS-02: dish with 400 kcal per portion × 1.5 = 600 kcal', () => {
    expect(scaleByPortion(dish, 1.5)).toEqual({
      energyKcal: 600,
      fatG: 15,
      carbsG: 75,
      proteinG: 30,
    });
  });

  it('rejects a per_100g dish and invalid factors', () => {
    expect(() => scaleByPortion({ ...dish, basis: 'per_100g' }, 1)).toThrow();
    expect(() => scaleByPortion(dish, 0)).toThrow(RangeError);
    expect(() => scaleByPortion(dish, NaN)).toThrow(RangeError);
  });
});

describe('scaleByGrams', () => {
  it('250 g of a per_100g dish', () => {
    expect(scaleByGrams({ ...dish, basis: 'per_100g' }, 250)).toEqual({
      energyKcal: 1000,
      fatG: 25,
      carbsG: 125,
      proteinG: 50,
    });
  });

  it('rejects a per_portion dish and invalid amounts', () => {
    expect(() => scaleByGrams(dish, 250)).toThrow();
    expect(() => scaleByGrams({ ...dish, basis: 'per_100g' }, -1)).toThrow(RangeError);
  });
});
