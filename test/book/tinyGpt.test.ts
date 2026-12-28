import { describe, expect, it } from 'vitest';
import { gptParameters } from '../../src/book/gptParameters';
import { seededRandom } from '../../src/book/math';
import {
    createGpt,
    encode,
    gptLoss,
    parameterCount,
    trainGpt,
    writeGpt,
} from '../../src/book/tinyGpt';

const TEXT = 'the cat sat on the mat. the dog sat on the log. ';
const SETTINGS = { context: 8, width: 8, heads: 2, layers: 2 };

describe('tiny GPT', () => {
    it('begins without any preference', () => {
        const model = createGpt(TEXT, SETTINGS, seededRandom(1));
        const ids = encode(model, TEXT);
        expect(gptLoss(model, ids.slice(0, 8), ids.slice(1, 9))).toBeCloseTo(
            Math.log(model.characters.length),
            0
        );
    });

    it('counts its parameters', () => {
        const model = createGpt('ab', SETTINGS, seededRandom(1));
        // tokens + positions + 2 × (attention + feed-forward) + output
        expect(parameterCount(model)).toBe(
            2 * 8 + 8 * 8 + 2 * (4 * 8 * 8 + 2 * 8 * 32) + 8 * 2
        );
    });

    it('calculates the same gradients as small changes show', () => {
        const model = createGpt(TEXT, SETTINGS, seededRandom(2));
        const ids = encode(model, TEXT);
        const [x, y] = [ids.slice(3, 11), ids.slice(4, 12)];
        gptLoss(model, x, y, true);
        const change = 1e-2;
        for (const { data, gradient } of model.parameters) {
            // The entry with the largest gradient is the least affected by
            // rounding.
            let i = 0;
            gradient.forEach((g, j) => {
                if (Math.abs(g) > Math.abs(gradient[i])) i = j;
            });
            const original = data[i];
            data[i] = original + change;
            const above = gptLoss(model, x, y);
            data[i] = original - change;
            const below = gptLoss(model, x, y);
            data[i] = original;
            const measured = (above - below) / (2 * change);
            expect(Math.abs(measured - gradient[i])).toBeLessThan(
                0.02 * Math.abs(gradient[i]) + 1e-4
            );
        }
    });

    it('cannot see later characters', () => {
        const model = createGpt(TEXT, SETTINGS, seededRandom(3));
        const ids = encode(model, 'the cat ');
        const changed = [...ids.slice(0, 4), 1, 2, 3, 4];
        const first = (input: number[]) =>
            gptLoss(model, input, ids.slice(1, 4));
        expect(first(ids)).toBeCloseTo(first(changed), 6);
    });

    it('learns a short text', () => {
        const random = seededRandom(4);
        const model = createGpt(TEXT, SETTINGS, random);
        const ids = encode(model, TEXT);
        let loss = 0;
        for (let i = 0; i < 400; i++) {
            loss = trainGpt(model, ids, 4, 0.01, random);
        }
        expect(loss).toBeLessThan(0.7);
        expect(writeGpt(model, 'the ', 40, 0.3, random)).toMatch(/sat on the/);
    }, 20_000);
});

it('counts the parameters that PyTorch reports for the project', () => {
    const counts = gptParameters({
        vocabulary: 65,
        width: 128,
        layers: 4,
        context: 64,
    });
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(816_705);
});
