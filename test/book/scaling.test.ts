import { describe, expect, it } from 'vitest';
import {
    cheapestModel,
    lossOf,
    majorityAccuracy,
    optimalSplit,
    scientific,
    short,
    tokensToReach,
    trainingCompute,
} from '../../src/book/scaling';

describe('scaling laws', () => {
    it.each([1e22, 5.9e23, 1e25])(
        'recommends about 20 tokens per parameter for %d FLOPs',
        (compute) => {
            const { parameters, tokens } = optimalSplit(compute);
            expect(trainingCompute(parameters, tokens)).toBeCloseTo(
                compute,
                -15
            );
            expect(tokens / parameters).toBeGreaterThan(15);
            expect(tokens / parameters).toBeLessThan(25);
        }
    );

    it('prefers Chinchilla to Gopher', () => {
        expect(lossOf(70e9, 1.4e12)).toBeLessThan(lossOf(280e9, 300e9));
    });

    it('finds the tokens that reach a loss', () => {
        const tokens = tokensToReach(2.05, 30e9)!;
        expect(lossOf(30e9, tokens)).toBeCloseTo(2.05);
        expect(tokensToReach(1.9, 1e9)).toBeUndefined();
    });

    it('chooses smaller models the more they are used', () => {
        const [never, some, much] = [0, 1e13, 1e15].map((used) =>
            cheapestModel(2.03, used)
        );
        expect(some).toBeLessThan(never);
        expect(much).toBeLessThan(some);
    });

    it('computes majority votes', () => {
        expect(majorityAccuracy(0.6, 1)).toBeCloseTo(0.6);
        // 3 · 0.6² · 0.4 + 0.6³
        expect(majorityAccuracy(0.6, 3)).toBeCloseTo(0.648);
        expect(majorityAccuracy(0.5, 101)).toBeCloseTo(0.5);
    });

    it('writes large numbers', () => {
        expect(short(7e9)).toBe('7B');
        expect(short(1.4e12)).toBe('1.4T');
        expect(short(405e9)).toBe('405B');
        expect(scientific(3.14e23)).toBe('3.1×10²³');
    });
});
