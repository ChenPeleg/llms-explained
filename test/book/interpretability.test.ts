import { describe, expect, it } from 'vitest';
import {
    bestProbe,
    directions,
    explain,
    layerDots,
    mix,
    praiseScore,
    probeAccuracy,
    runFact,
    steer,
} from '../../src/book/interpretability';

const ON = [false, false, false, false];

describe('the praise network', () => {
    it('understands negation, until its neuron is switched off', () => {
        const notGood = { kind: 1, harsh: 0, not: 1 };
        expect(praiseScore({ kind: 1, harsh: 0, not: 0 }, ON)).toBe(1);
        expect(praiseScore({ kind: 0, harsh: 1, not: 1 }, ON)).toBe(1);
        expect(praiseScore(notGood, ON)).toBe(-1);
        expect(praiseScore(notGood, [false, false, true, false])).toBe(1);
    });
});

describe('probes', () => {
    const best = (separation: number, shuffled: boolean) => {
        const dots = layerDots(separation, shuffled);
        return probeAccuracy(dots, bestProbe(dots));
    };

    it('read real labels better from deeper layers', () => {
        expect(best(1.1, false)).toBeGreaterThan(0.9);
        expect(best(0.1, false)).toBeLessThan(best(1.1, false));
        expect(best(1.1, true)).toBeLessThan(0.75);
    });
});

describe('the dictionary', () => {
    it('finds the active concepts again', () => {
        const dictionary = [...directions(5)].map(([x, y], i) => [
            x,
            y,
            i % 2 ? 0.8 : -0.8,
        ]);
        const vector = mix(dictionary, [0, 1, 0, 0, 0]);
        const found = explain(vector, dictionary, 0.05);
        expect(found[1]).toBeGreaterThan(0.85);
        expect(Math.max(found[0], found[2], found[3], found[4])).toBeLessThan(
            0.1
        );
        expect(explain(vector, dictionary, 5)).toEqual([0, 0, 0, 0, 0]);
    });
});

describe('activation patching', () => {
    const cities = { a: 'Paris', b: 'Rome' };
    const source = runFact('a', cities).saved;
    const swap = (layer: number, place: number) =>
        runFact('b', cities, { layer, place, state: source[layer][place] })
            .answer;

    it('finds the fact at the name first and at the end later', () => {
        expect(runFact('b', cities).answer).toBe('Rome');
        expect([0, 2, 4, 5].map((layer) => swap(layer, 1))).toEqual([
            'Paris',
            'Paris',
            'Paris',
            'Rome',
        ]);
        expect([0, 4, 5].map((layer) => swap(layer, 3))).toEqual([
            'Rome',
            'Rome',
            'Paris',
        ]);
    });
});

describe('steer', () => {
    it('changes nothing at strength 0', () => {
        expect(steer([1, 1], [1, -1], 0)).toEqual([0.5, 0.5]);
        expect(steer([1, 1], [1, -1], 3)[0]).toBeGreaterThan(0.99);
    });
});
