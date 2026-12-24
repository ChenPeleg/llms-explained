import { softmax } from './math';

export interface SamplingSettings {
    temperature: number;
    /** How many tokens may stay; Infinity for all. */
    topK: number;
    /** Share of probability that must stay; 1 for all. */
    topP: number;
    /** Least probability, relative to the favourite; 0 for no limit. */
    minP: number;
}

/**
 * Probabilities after temperature and the cuts. Removed tokens get 0. The
 * scores must be sorted from high to low.
 */
export const applySampling = (
    scores: number[],
    { temperature, topK, topP, minP }: SamplingSettings
): number[] => {
    const probabilities = softmax(scores.map((score) => score / temperature));
    let before = 0;
    const kept = probabilities.map((p, i) => {
        // The small tolerance absorbs rounding errors in the running sum.
        const stays =
            i === 0 ||
            (i < topK && before < topP - 1e-9 && p >= minP * probabilities[0]);
        before += p;
        return stays ? p : 0;
    });
    const total = kept.reduce((a, b) => a + b, 0);
    return kept.map((p) => p / total);
};
