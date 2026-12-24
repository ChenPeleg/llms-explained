import { describe, expect, it } from 'vitest';
import {
    combine,
    nearest,
    similarity,
    vectorOf,
    wordMap,
    words,
} from '../../src/book/wordVectors';

describe('word vectors', () => {
    it('has a vector for every word on the map', () => {
        for (const [word] of Object.values(wordMap).flat()) {
            expect(words).toContain(word);
        }
    });

    it('keeps the similarities described in the text', () => {
        expect(similarity('cat', 'cat')).toBeCloseTo(1);
        expect(similarity('cat', 'dog')).toBeGreaterThan(0.8);
        expect(similarity('hot', 'cold')).toBeGreaterThan(0.7);
        expect(similarity('car', 'banana')).toBeLessThan(0.2);
    });

    it('solves king − man + woman only without the input words', () => {
        const result = combine([
            ['king', 1],
            ['man', -1],
            ['woman', 1],
        ]);
        expect(nearest(result, 1)[0].word).toBe('king');
        expect(nearest(result, 1, ['king', 'man', 'woman'])[0].word).toBe(
            'queen'
        );
    });

    it('puts larger ahead of smaller for bigger − big + small', () => {
        const result = combine([
            ['bigger', 1],
            ['big', -1],
            ['small', 1],
        ]);
        expect(nearest(result, 2).map(({ word }) => word)).toEqual([
            'larger',
            'smaller',
        ]);
    });

    it('fails clearly for an unknown word', () => {
        expect(() => vectorOf('qwerty')).toThrow('qwerty');
    });
});
