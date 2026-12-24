import { describe, expect, it } from 'vitest';
import {
    jaccard,
    minHash,
    shingles,
    signatureMatch,
} from '../../src/book/nearDuplicates';
import { packRows, padRows, wasted } from '../../src/book/packing';

describe('near duplicates', () => {
    it('cuts texts into groups of words', () => {
        expect([...shingles('A b, c d.')]).toEqual(['a b c', 'b c d']);
    });

    it('measures the shared part', () => {
        const a = new Set(['1', '2', '3', '4']);
        const b = new Set(['3', '4', '5', '6']);
        expect(jaccard(a, b)).toBeCloseTo(1 / 3);
        expect(jaccard(a, a)).toBe(1);
        expect(jaccard(new Set(), new Set())).toBe(0);
    });

    it('estimates the similarity by MinHash', () => {
        const range = (from: number, to: number) =>
            new Set(
                Array.from({ length: to - from }, (_, i) => `item ${from + i}`)
            );
        const [a, b] = [range(0, 60), range(20, 80)];
        const estimate = signatureMatch(minHash(a, 1000), minHash(b, 1000));
        expect(jaccard(a, b)).toBe(0.5);
        expect(estimate).toBeGreaterThan(0.44);
        expect(estimate).toBeLessThan(0.56);
    });
});

describe('packing', () => {
    it('wastes far less than padding', () => {
        const lengths = [500, 700, 800];
        expect(wasted(padRows(lengths, 2048), 2048)).toBeCloseTo(0.674, 3);
        expect(packRows(lengths, 2048)).toHaveLength(1);
        expect(wasted(packRows(lengths, 2048), 2048)).toBeCloseTo(0.023, 3);
    });

    it('continues long texts in the next row', () => {
        expect(packRows([5, 4], 4)).toEqual([
            [{ text: 0, length: 4 }],
            [
                { text: 0, length: 1 },
                { text: 1, length: 3 },
            ],
            [{ text: 1, length: 1 }],
        ]);
    });
});
