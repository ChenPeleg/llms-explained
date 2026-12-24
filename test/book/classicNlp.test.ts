import { describe, expect, it } from 'vitest';
import {
    generateNGram,
    naiveBayes,
    tfidf,
    tokenize,
    trainNGram,
} from '../../src/book/classicNlp';
import { seededRandom } from '../../src/book/math';

describe('n-gram model', () => {
    const tokens = tokenize('the cat sat. the cat ran. the dog sat.');

    it('counts what followed each context', () => {
        const next = trainNGram(tokens, 2).get('the');
        expect(Object.fromEntries(next!)).toEqual({ cat: 2, dog: 1 });
    });

    it('writes only pairs it has seen', () => {
        const text = generateNGram(tokens, 2, 20, seededRandom(3));
        const table = trainNGram(tokens, 2);
        for (let i = 1; i < text.length; i++) {
            expect(table.get(text[i - 1])?.has(text[i])).toBe(true);
        }
    });

    it('works without any context', () => {
        expect(generateNGram(tokens, 1, 5, seededRandom(1))).toHaveLength(5);
    });
});

it('TF-IDF is zero for a word found in every document', () => {
    const rows = tfidf(['the cat and the hat', 'the dog'], 0);
    expect(rows.find(({ word }) => word === 'the')?.score).toBe(0);
    expect(rows.find(({ word }) => word === 'cat')?.score).toBeCloseTo(
        Math.log(2)
    );
});

describe('Naive Bayes', () => {
    const classify = naiveBayes(['free prize'], ['lunch today']);

    it('follows the evidence', () => {
        expect(classify('free lunch prize').probability).toBeGreaterThan(0.5);
        expect(classify('today').probability).toBeLessThan(0.5);
    });

    it('ignores words it never saw', () => {
        const { votes, probability } = classify('zebra');
        expect(votes[0].vote).toBeUndefined();
        expect(probability).toBeCloseTo(0.5);
    });
});
