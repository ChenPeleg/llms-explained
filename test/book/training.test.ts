import { describe, expect, it } from 'vitest';
import {
    countNext,
    createBigram,
    trainStep,
    writeText,
} from '../../src/book/bigram';
import { seededRandom } from '../../src/book/math';
import { fitPolynomial } from '../../src/book/polynomial';

describe('bigram network', () => {
    const text = 'abababac';
    const start = createBigram(text, seededRandom(1));
    const counts = countNext(text, start.characters);
    const train = (steps: number, rate: number) => {
        let model = start;
        const losses: number[] = [];
        for (let i = 0; i < steps; i++) {
            const result = trainStep(model, counts, rate);
            model = result.model;
            losses.push(result.loss);
        }
        return { model, losses };
    };

    it('counts neighbours', () => {
        expect(start.characters).toEqual(['a', 'b', 'c']);
        expect(counts[0]).toEqual([0, 3, 1]);
    });

    it('has the correct gradient', () => {
        const h = 1e-5;
        const before = trainStep(start, counts, 0).loss;
        const shifted = {
            ...start,
            weights: start.weights.map((row, i) =>
                row.map((value, j) => (i === 0 && j === 1 ? value + h : value))
            ),
        };
        const numeric = (trainStep(shifted, counts, 0).loss - before) / h;
        const analytic =
            start.weights[0][1] -
            trainStep(start, counts, 1).model.weights[0][1];
        expect(analytic).toBeCloseTo(numeric, 4);
    });

    it('approaches the best possible loss', () => {
        const { losses } = train(3000, 2);
        // Four "a", followed by "b" three times and by "c" once; "b" is certain.
        const best = (4 / 7) * -(0.75 * Math.log(0.75) + 0.25 * Math.log(0.25));
        expect(losses.at(-1)).toBeGreaterThan(best);
        expect(losses.at(-1)).toBeLessThan(best + 0.02);
    });

    it('writes only known characters', () => {
        expect(writeText(start, 30, seededRandom(2))).toMatch(/^[abc]+$/);
    });
});

describe('fitPolynomial', () => {
    it('recovers a polynomial of the same degree', () => {
        const f = (x: number) => 1 - 2 * x + 3 * x ** 3;
        const model = fitPolynomial(
            [-0.9, -0.5, 0, 0.3, 0.8].map((x) => [x, f(x)]),
            3
        );
        expect(model(0.6)).toBeCloseTo(f(0.6), 5);
    });
});
