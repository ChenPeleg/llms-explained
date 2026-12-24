import { describe, expect, it } from 'vitest';
import { routeTokens } from '../../src/book/moe';

describe('routeTokens', () => {
    const busiest = (favour: number) => {
        const chosen = routeTokens(1000, 8, 2, favour, 1).flat();
        return Math.max(
            ...Array.from(
                { length: 8 },
                (_, e) => chosen.filter((x) => x === e).length
            )
        );
    };

    it('chooses different experts for a token', () => {
        for (const experts of routeTokens(20, 8, 3, 0.5, 1)) {
            expect(new Set(experts).size).toBe(3);
        }
    });

    it('becomes unbalanced when some experts are favoured', () => {
        // Perfect balance would be 250 tokens each.
        expect(busiest(0)).toBeLessThan(300);
        expect(busiest(1)).toBeGreaterThan(500);
    });
});
