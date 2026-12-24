import { describe, expect, it } from 'vitest';
import {
    createNetwork,
    gradientOf,
    makeExamples,
    networkLoss,
    predict,
    trainNetwork,
} from '../../src/book/tinyNetwork';

const accuracy = (
    pattern: 'corners' | 'circle' | 'halves',
    neurons: number
) => {
    const data = makeExamples(pattern);
    const { parameters } = trainNetwork(createNetwork(neurons, 1), data, 1500);
    return (
        data.filter(
            ({ x, y, label }) => predict(parameters, x, y) > 0.5 === !!label
        ).length / data.length
    );
};

describe('tiny network', () => {
    it('has the correct gradient', () => {
        const data = makeExamples('corners');
        const { parameters } = createNetwork(2, 3);
        const gradient = gradientOf(parameters, data);
        parameters.forEach((_, k) => {
            const shifted = parameters.map((p, i) => (i === k ? p + 1e-5 : p));
            const numeric =
                (networkLoss(shifted, data) - networkLoss(parameters, data)) /
                1e-5;
            expect(gradient[k]).toBeCloseTo(numeric, 3);
        });
    });

    it('needs more than one neuron for opposite corners', () => {
        expect(accuracy('halves', 1)).toBeGreaterThan(0.95);
        expect(accuracy('corners', 1)).toBeLessThan(0.85);
        expect(accuracy('corners', 8)).toBeGreaterThan(0.95);
    });
});
