/**
 * Loss as a function of parameters and tokens, L = E + A/N^α + B/D^β, with
 * the constants of Besiroglu et al. (2024), "Chinchilla Scaling: A
 * Replication Attempt".
 */
const FIT = {
    floor: 1.8172,
    a: 482.01,
    alpha: 0.3478,
    b: 2085.43,
    beta: 0.3658,
};

export const LOSS_FLOOR = FIT.floor;

export const sizePenalty = (parameters: number) =>
    FIT.a / parameters ** FIT.alpha;
export const dataPenalty = (tokens: number) => FIT.b / tokens ** FIT.beta;
export const lossOf = (parameters: number, tokens: number) =>
    FIT.floor + sizePenalty(parameters) + dataPenalty(tokens);

export const trainingCompute = (parameters: number, tokens: number) =>
    6 * parameters * tokens;

/** Model sizes to compare: 100 million to 10 trillion, evenly in the log. */
export const SIZES = Array.from({ length: 251 }, (_, i) => 10 ** (8 + i / 50));

const lowest = <T>(items: T[], cost: (item: T) => number) =>
    items.reduce((best, item) => (cost(item) < cost(best) ? item : best));

/** The best split of a training budget between parameters and tokens. */
export const optimalSplit = (compute: number) => {
    const tokensFor = (parameters: number) => compute / (6 * parameters);
    const parameters = lowest(SIZES, (n) => lossOf(n, tokensFor(n)));
    return { parameters, tokens: tokensFor(parameters) };
};

/** Tokens a model must read to reach the loss; undefined if it never can. */
export const tokensToReach = (loss: number, parameters: number) => {
    const remaining = loss - FIT.floor - sizePenalty(parameters);
    return remaining > 0 ? (FIT.b / remaining) ** (1 / FIT.beta) : undefined;
};

/** Compute for training to the loss and then processing `used` tokens. */
export const lifetimeCompute = (
    loss: number,
    parameters: number,
    used: number
) => {
    const tokens = tokensToReach(loss, parameters);
    return tokens === undefined
        ? Infinity
        : trainingCompute(parameters, tokens) + 2 * parameters * used;
};

export const cheapestModel = (loss: number, used: number) =>
    lowest(SIZES, (n) => lifetimeCompute(loss, n, used));

/** Chance that more than half of `n` (odd) independent answers are right. */
export const majorityAccuracy = (p: number, n: number) => {
    let term = (1 - p) ** n;
    let total = 0;
    for (let k = 0; k <= n; k++) {
        if (k > n / 2) total += term;
        term *= ((n - k) / (k + 1)) * (p / (1 - p));
    }
    return total;
};

/** Short text for a large number, such as 7B or 1.4T. */
export const short = (value: number): string => {
    const units = ['', 'K', 'M', 'B', 'T', 'Q'];
    const power = Math.min(
        units.length - 1,
        Math.max(0, Math.floor(Math.log10(value) / 3))
    );
    const scaled = value / 1000 ** power;
    return `${scaled >= 100 ? scaled.toFixed(0) : Number(scaled.toPrecision(2))}${units[power]}`;
};

const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/** Scientific notation, such as 3.1×10²³. */
export const scientific = (value: number) => {
    const [digits, power] = value.toExponential(1).split('e');
    return `${digits}×10${[...String(Math.abs(Number(power)))].map((d) => SUPERSCRIPTS[Number(d)]).join('')}`;
};
