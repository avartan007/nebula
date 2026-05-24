import { describe, it, expect } from 'vitest';
import { generateBirthChart } from '../data/birthChart';
import { parseBirthChart } from './schemas';

describe('BirthChart schema', () => {
  it('parses a generated birth chart', () => {
    const chart = generateBirthChart('1990-01-01', '12:00', 'Somewhere');
    const parsed = parseBirthChart(chart);
    expect(parsed).not.toBeNull();
    if (parsed) {
      expect(parsed).toHaveProperty('sunSign');
      expect(Array.isArray(parsed.placements)).toBe(true);
    }
  });
});
