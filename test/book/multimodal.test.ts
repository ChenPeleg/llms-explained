import { describe, expect, it } from 'vitest';
import {
    addNoise,
    gaussianNoise,
    imageTokens,
    matches,
    mixTones,
    pullAndPush,
    removeNoise,
    spectrum,
    startPairs,
} from '../../src/book/multimodal';

describe('imageTokens', () => {
    it('counts the squares', () => {
        expect(imageTokens(224, 224, 16)).toBe(196);
        expect(imageTokens(448, 448, 14)).toBe(1024);
        expect(imageTokens(225, 224, 16)).toBe(15 * 14);
    });
});

describe('contrastive training', () => {
    it('brings matching pairs together', () => {
        let pairs = startPairs(4, 2);
        const before = matches(pairs).map((row, i) => row[i]);
        for (let i = 0; i < 60; i++) pairs = pullAndPush(pairs, 0.1);
        const after = matches(pairs).map((row, i) => row[i]);
        after.forEach((value, i) => {
            expect(value).toBeGreaterThan(0.8);
            expect(value).toBeGreaterThan(before[i]);
        });
    });
});

describe('spectrum', () => {
    it('finds the tones in a mixed wave', () => {
        const wave = mixTones(
            [
                [3, 1],
                [8, 0.4],
            ],
            200
        );
        const found = spectrum(wave, 10);
        expect(found[2]).toBeCloseTo(1);
        expect(found[7]).toBeCloseTo(0.4);
        expect(found[4]).toBeCloseTo(0);
    });
});

describe('noise', () => {
    it('can be removed exactly when it is known', () => {
        const picture = [1, -1, 0.5, 0];
        const noise = gaussianNoise(4, 1);
        const back = removeNoise(addNoise(picture, noise, 0.3), noise, 0.3);
        back.forEach((value, i) => expect(value).toBeCloseTo(picture[i]));
    });

    it('has mean 0 and variance 1', () => {
        const noise = gaussianNoise(5000, 2);
        const mean = noise.reduce((a, b) => a + b) / 5000;
        const variance = noise.reduce((a, b) => a + b * b, 0) / 5000;
        expect(mean).toBeCloseTo(0, 1);
        expect(variance).toBeCloseTo(1, 1);
    });
});
