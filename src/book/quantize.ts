import { dot } from './math';

/** Rounds to 2^bits - 1 evenly spaced marks, one step size per group. */
export const quantize = (
    weights: number[],
    bits: number,
    groupSize = weights.length
): number[] => {
    const top = 2 ** (bits - 1) - 1;
    const result: number[] = [];
    for (let i = 0; i < weights.length; i += groupSize) {
        const group = weights.slice(i, i + groupSize);
        const step = Math.max(...group.map(Math.abs)) / top || 1;
        result.push(...group.map((w) => Math.round(w / step) * step));
    }
    return result;
};

/** Size of the error relative to the size of the weights. */
export const relativeError = (weights: number[], rounded: number[]) =>
    Math.sqrt(
        weights.reduce((sum, w, i) => sum + (w - rounded[i]) ** 2, 0) /
            weights.reduce((sum, w) => sum + w * w, 0)
    );

/**
 * The idea of GPTQ for one row and one typical input: after each rounding,
 * the weights still to come are moved to make up for the error.
 */
export const roundWithCompensation = (
    weights: number[],
    input: number[],
    step: number
): number[] => {
    const open = [...weights];
    return open.map((_, i) => {
        const rounded = Math.round(open[i] / step) * step;
        const error = (open[i] - rounded) * input[i];
        const rest = input.slice(i + 1);
        const strength = dot(rest, rest);
        for (let j = i + 1; strength && j < open.length; j++) {
            open[j] += (error * input[j]) / strength;
        }
        return rounded;
    });
};
