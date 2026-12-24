import { describe, expect, it } from 'vitest';
import {
    continuousBatching,
    staticBatching,
    usedShare,
} from '../../src/book/batching';
import { dot } from '../../src/book/math';
import {
    quantize,
    relativeError,
    roundWithCompensation,
} from '../../src/book/quantize';

describe('quantize', () => {
    it('matches the example in the text', () => {
        const rounded = quantize([0.9, -0.3, 0.1, 0.05], 4);
        [0.9, -0.257, 0.129, 0].forEach((value, i) =>
            expect(rounded[i]).toBeCloseTo(value, 3)
        );
    });

    it('limits the damage of an outlier with small groups', () => {
        const weights = [
            5,
            ...Array.from({ length: 63 }, (_, i) => Math.sin(i + 1) / 10),
        ];
        const error = (group: number) =>
            relativeError(
                weights.slice(1),
                quantize(weights, 4, group).slice(1)
            );
        expect(error(64)).toBeCloseTo(1);
        expect(error(8)).toBeLessThan(0.5);
    });
});

describe('roundWithCompensation', () => {
    it('comes closer to the exact result than plain rounding', () => {
        const [weights, input] = [
            [0.42, -0.17, 0.33, 0.08],
            [2, -1, 3, 1],
        ];
        const error = (rounded: number[]) =>
            Math.abs(dot(weights, input) - dot(rounded, input));
        const plain = weights.map((w) => Math.round(w / 0.2) * 0.2);
        const smart = roundWithCompensation(weights, input, 0.2);
        expect(error(smart)).toBeLessThan(error(plain));
    });
});

describe('batching', () => {
    it('leaves seats empty in a static batch', () => {
        const plan = staticBatching([2, 2, 10], 3);
        expect(plan[0]).toHaveLength(10);
        expect(usedShare(plan)).toBeCloseTo(14 / 30);
    });

    it('fills free seats at once when continuous', () => {
        const lengths = [2, 2, 6, 3, 1];
        const plan = continuousBatching(lengths, 3);
        expect(plan[0]).toEqual([0, 0, 3, 3, 3, null]);
        expect(plan[1]).toEqual([1, 1, 4, null, null, null]);
        expect(plan[0].length).toBeLessThan(
            staticBatching(lengths, 3)[0].length
        );
    });
});
