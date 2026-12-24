import { describe, expect, it } from 'vitest';
import { beamSearch, type TreeNode } from '../../src/book/beam';
import { applySampling } from '../../src/book/sampling';
import { followers, STORY, writeGreedily } from '../../src/book/stories';

describe('applySampling', () => {
    const scores = [0.6, 0.25, 0.1, 0.05].map(Math.log);
    const all = { temperature: 1, topK: Infinity, topP: 1, minP: 0 };
    const kept = (settings: object) =>
        applySampling(scores, { ...all, ...settings }).filter(Boolean).length;

    it('keeps everything without limits', () => {
        const result = applySampling(scores, all);
        expect(result[0]).toBeCloseTo(0.6);
        expect(result[3]).toBeCloseTo(0.05);
    });

    it('applies top-k, top-p and min-p', () => {
        expect(kept({ topK: 3 })).toBe(3);
        expect(kept({ topP: 0.8 })).toBe(2);
        expect(kept({ topP: 0.6 })).toBe(1);
        expect(kept({ minP: 0.1 })).toBe(3);
    });

    it('rescales what remains', () => {
        const [first, second] = applySampling(scores, { ...all, topP: 0.8 });
        expect(first).toBeCloseTo(0.706, 3);
        expect(second).toBeCloseTo(0.294, 3);
    });
});

describe('beamSearch', () => {
    const tree: TreeNode[] = [
        {
            word: 'a',
            probability: 0.6,
            next: [{ word: 'x', probability: 0.3 }],
        },
        {
            word: 'b',
            probability: 0.4,
            next: [{ word: 'y', probability: 0.9 }],
        },
    ];

    it('is greedy with one beam', () => {
        expect(beamSearch(tree, 1).at(-1)![0].words).toEqual(['a', 'x']);
    });

    it('finds the better sentence with two', () => {
        const [best] = beamSearch(tree, 2).at(-1)!;
        expect(best.words).toEqual(['b', 'y']);
        expect(best.probability).toBeCloseTo(0.36);
    });
});

describe('story model', () => {
    it.each(['en', 'he'] as const)(
        'always has a next word in %s',
        (language) => {
            const text = STORY[language];
            const table = followers(text);
            for (const word of text.split(' ')) {
                const total = table
                    .get(word)!
                    .reduce((sum, { probability }) => sum + probability, 0);
                expect(total).toBeCloseTo(1);
            }
        }
    );

    it.each(['en', 'he'] as const)(
        'escapes loops with a penalty in %s',
        (language) => {
            const variety = (penalty: number) =>
                new Set(writeGreedily(STORY[language], 48, penalty)).size;
            expect(variety(0.5)).toBeGreaterThan(variety(0) + 5);
        }
    );
});
