import { seededRandom, softmax } from './math';

/**
 * Toy routing: every token gets random scores for all experts, and a `favour`
 * makes the first experts more popular. Returns the chosen experts by token.
 */
export const routeTokens = (
    tokens: number,
    experts: number,
    active: number,
    favour: number,
    seed: number
) => {
    const random = seededRandom(seed);
    return Array.from({ length: tokens }, () => {
        const probabilities = softmax(
            Array.from(
                { length: experts },
                (_, e) => random() * 3 + (favour * 3 * (experts - e)) / experts
            )
        );
        return probabilities
            .map((probability, expert) => ({ expert, probability }))
            .sort((a, b) => b.probability - a.probability)
            .slice(0, active)
            .map(({ expert }) => expert);
    });
};
