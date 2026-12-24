import { describe, expect, it } from 'vitest';
import { countPairs, mergePair, toWords } from '../../src/book/bpe';
import { loadTokenizer } from '../../src/book/gptTokenizers';

describe('BPE training', () => {
    const train = (text: string, steps: number) => {
        let words = toWords(text);
        const learned: string[] = [];
        for (let i = 0; i < steps; i++) {
            const [best] = countPairs(words);
            words = mergePair(words, best);
            learned.push(best.left + best.right);
        }
        return { words, learned };
    };

    it('finds the merges of the 2016 paper', () => {
        const text = [
            ...Array(5).fill('low'),
            ...Array(2).fill('lower'),
            ...Array(6).fill('newest'),
            ...Array(3).fill('widest'),
        ].join(' ');
        const { learned, words } = train(text, 4);
        expect(learned).toEqual(['es', 'est', 'lo', 'low']);
        expect(words[1].pieces).toEqual(['low', 'e', 'r']);
    });

    it('does not merge overlapping pairs twice', () => {
        expect(mergePair(toWords('aaa'), { left: 'a', right: 'a' })).toEqual([
            { pieces: ['aa', 'a'], count: 1 },
        ]);
    });
});

describe('GPT tokenizers', () => {
    it('gives the numbers quoted in the text', async () => {
        const gpt4 = await loadTokenizer('cl100k');
        expect(gpt4('Hello, world!').map(({ id }) => id)).toEqual([
            9906, 11, 1917, 0,
        ]);
        expect(gpt4('12345678').map(({ text }) => text)).toEqual([
            '123',
            '456',
            '78',
        ]);
    });

    it('accepts text that looks like a special token', async () => {
        const gpt2 = await loadTokenizer('r50k');
        const text = '<|endoftext|>';
        expect(
            gpt2(text)
                .map((token) => token.text)
                .join('')
        ).toBe(text);
    });
});
