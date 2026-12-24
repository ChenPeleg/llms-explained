import { describe, expect, it } from 'vitest';
import { searchAll } from '../../src/book/game24';
import { advantages, practise } from '../../src/book/groupPractice';
import { seededRandom, softmax } from '../../src/book/math';
import { bestOfMany } from '../../src/book/verifier';

describe('Game of 24', () => {
    it('finds solutions and recognises impossible numbers', () => {
        expect(searchAll([4, 9, 10, 13]).solution).toBeDefined();
        expect(searchAll([3, 3, 8, 8]).solution).toBeDefined();
        expect(searchAll([1, 1, 1, 1]).solution).toBeUndefined();
    });
});

describe('bestOfMany', () => {
    it('brings nothing without a skilled verifier', () => {
        expect(bestOfMany(0.2, 20, 0)).toBeCloseTo(0.2, 1);
    });

    it('approaches the ideal value with a very good one', () => {
        expect(bestOfMany(0.1, 20, 20)).toBeCloseTo(1 - 0.9 ** 20, 1);
    });
});

describe('group practice', () => {
    it('gives no advantage when all rewards are equal', () => {
        expect(advantages([0, 0, 0])).toEqual([0, 0, 0]);
        expect(advantages([1, 0])).toEqual([1, -1]);
    });

    it('reinforces the most successful habit', () => {
        const random = seededRandom(1);
        let logits = [1, 0, -1];
        for (let i = 0; i < 200; i++) {
            logits = practise(logits, [0.1, 0.3, 0.9], 16, 0.4, random);
        }
        expect(softmax(logits)[2]).toBeGreaterThan(0.8);
    });
});
