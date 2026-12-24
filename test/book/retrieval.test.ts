import { describe, expect, it } from 'vitest';
import { search, splitWords } from '../../src/book/retrieval';

describe('search', () => {
    it('finds the section that fits, despite other word forms', () => {
        const sections = [
            'Parcels are delivered in two days.',
            'Goods can be returned within a month.',
            'The shop closes at seven.',
        ];
        expect(search('returning goods', sections)[0].index).toBe(1);
        expect(search('delivery of a parcel', sections)[0].index).toBe(0);
        expect(search('xyz', sections)[0].score).toBe(0);
    });
});

describe('splitWords', () => {
    it('covers everything with the wanted overlap', () => {
        expect(splitWords(10, 4, 0)).toEqual([
            [0, 4],
            [4, 8],
            [8, 10],
        ]);
        expect(splitWords(10, 4, 1)).toEqual([
            [0, 4],
            [3, 7],
            [6, 10],
        ]);
        expect(splitWords(3, 4, 2)).toEqual([[0, 3]]);
    });
});
