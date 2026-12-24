/** Small numeric helpers shared by the demos. */

export const softmax = (scores: number[]): number[] => {
    const max = Math.max(...scores);
    const exps = scores.map((score) => Math.exp(score - max));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((value) => value / sum);
};

export const dot = (a: number[], b: number[]) =>
    a.reduce((sum, value, i) => sum + value * b[i], 0);

export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

export const percent = (value: number, digits = 0) =>
    `${(value * 100).toFixed(digits)}%`;

/** Repeatable random numbers in [0, 1), so demos and tests are stable. */
export const seededRandom = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Index drawn with the given probabilities, which must sum to 1. */
export const sampleIndex = (probabilities: number[], random: number) => {
    let cumulative = 0;
    for (let i = 0; i < probabilities.length; i++) {
        cumulative += probabilities[i];
        if (random < cumulative) return i;
    }
    return probabilities.length - 1;
};
