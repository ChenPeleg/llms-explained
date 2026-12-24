import { describe, expect, it } from 'vitest';
import { afterDuel, winProbability } from '../../src/book/elo';

describe('elo', () => {
    it('gives the probabilities named in the text', () => {
        expect(winProbability(1000, 1000)).toBe(0.5);
        expect(winProbability(1100, 1000)).toBeCloseTo(0.64, 2);
        expect(winProbability(1200, 1000)).toBeCloseTo(0.76, 2);
        expect(winProbability(1400, 1000)).toBeCloseTo(0.91, 2);
    });

    it('moves more points after a surprise and creates none', () => {
        const expected = afterDuel(1200, 1000);
        const surprise = afterDuel(1000, 1200);
        expect(surprise[0] - 1000).toBeGreaterThan(expected[0] - 1200);
        expect(expected[0] + expected[1]).toBeCloseTo(2200);
    });
});
