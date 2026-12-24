import { describe, expect, it } from 'vitest';
import { lowRankApproximation, relativeError } from '../../src/book/lowRank';

describe('lowRankApproximation', () => {
    it('is exact when the rank suffices', () => {
        // Sum of two outer products, so the rank is 2.
        const matrix = [1, 2, 3, 4].map((a) =>
            [1, -1, 2].map((b, j) => a * b + (a % 2) * j)
        );
        expect(
            relativeError(matrix, lowRankApproximation(matrix, 2))
        ).toBeLessThan(1e-6);
        expect(
            relativeError(matrix, lowRankApproximation(matrix, 1))
        ).toBeGreaterThan(0.05);
    });

    it('finds the largest direction first', () => {
        const result = lowRankApproximation(
            [
                [3, 0],
                [0, 1],
            ],
            1
        );
        expect(result[0][0]).toBeCloseTo(3);
        expect(result[1][1]).toBeCloseTo(0);
    });
});
