import { parseMass, parseNutrientValue } from '../validation';

describe('parseNutrientValue', () => {
  it.each([
    ['450', 450],
    ['0', 0],
    [' 12 ', 12],
    ['12,5', 12.5],
    ['12.5', 12.5],
    ['0.125', 0.125],
  ])('accepts %p (M-01, German decimal comma)', (input, value) => {
    expect(parseNutrientValue(input)).toEqual({ ok: true, value });
  });

  it.each(['-5', '−5', '- 5', 'abc', '12 g', '1,2,3', '1e3', 'Infinity', '', '  '])(
    'rejects %p (M-01)',
    (input) => {
      expect(parseNutrientValue(input).ok).toBe(false);
    },
  );

  it.each(['1.234', '1.234,5'])('rejects the ambiguous thousands dot in %p', (input) => {
    expect(parseNutrientValue(input)).toEqual({
      ok: false,
      message: expect.stringContaining('Tausenderpunkt'),
    });
  });
});

describe('parseMass', () => {
  it('accepts a mass > 0 g', () => {
    expect(parseMass('250,5')).toEqual({ ok: true, value: 250.5 });
  });

  it.each(['0', '0,0', '-1', '', 'abc'])('rejects %p (SRS 4.2.4)', (input) => {
    expect(parseMass(input).ok).toBe(false);
  });
});
