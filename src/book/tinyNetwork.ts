import { seededRandom } from './math';

export interface Example {
    x: number;
    y: number;
    label: 0 | 1;
}

/**
 * Two inputs, one hidden tanh layer, one sigmoid output. All parameters live
 * in one flat list: (w_x, w_y, bias, output weight) per neuron, then the
 * output bias.
 */
export interface TinyNetwork {
    parameters: number[];
    velocity: number[];
}

export const createNetwork = (neurons: number, seed: number): TinyNetwork => {
    const random = seededRandom(seed);
    const parameters = Array.from(
        { length: neurons * 4 + 1 },
        () => (random() - 0.5) * 2
    );
    return { parameters, velocity: parameters.map(() => 0) };
};

export const predict = (parameters: number[], x: number, y: number) => {
    let sum = parameters[parameters.length - 1];
    for (let i = 0; i + 3 < parameters.length; i += 4) {
        const [a, b, c, out] = parameters.slice(i, i + 4);
        sum += out * Math.tanh(a * x + b * y + c);
    }
    return 1 / (1 + Math.exp(-sum));
};

export const networkLoss = (parameters: number[], data: Example[]) =>
    data.reduce((total, { x, y, label }) => {
        const p = predict(parameters, x, y);
        return total - Math.log(Math.max(1e-9, label ? p : 1 - p));
    }, 0) / data.length;

export const gradientOf = (parameters: number[], data: Example[]) => {
    const gradient = parameters.map(() => 0);
    for (const { x, y, label } of data) {
        const error = (predict(parameters, x, y) - label) / data.length;
        gradient[gradient.length - 1] += error;
        for (let i = 0; i + 3 < parameters.length; i += 4) {
            const [a, b, c, out] = parameters.slice(i, i + 4);
            const h = Math.tanh(a * x + b * y + c);
            const back = error * out * (1 - h * h);
            gradient[i] += back * x;
            gradient[i + 1] += back * y;
            gradient[i + 2] += back;
            gradient[i + 3] += error * h;
        }
    }
    return gradient;
};

/** Gradient descent with momentum. */
export const trainNetwork = (
    network: TinyNetwork,
    data: Example[],
    steps: number,
    rate = 0.3
): TinyNetwork => {
    let { parameters, velocity } = network;
    for (let s = 0; s < steps; s++) {
        const gradient = gradientOf(parameters, data);
        velocity = velocity.map((v, i) => 0.9 * v + gradient[i]);
        const step = velocity;
        parameters = parameters.map((p, i) => p - rate * step[i]);
    }
    return { parameters, velocity };
};

export type Pattern = 'halves' | 'corners' | 'circle';

export const makeExamples = (pattern: Pattern): Example[] => {
    const random = seededRandom(9);
    const examples: Example[] = [];
    while (examples.length < 80) {
        const x = random() * 2 - 1;
        const y = random() * 2 - 1;
        const value =
            pattern === 'halves'
                ? x + 0.6 * y
                : pattern === 'corners'
                  ? 2 * x * y
                  : 0.36 - x * x - y * y;
        // Leaves a gap along the border.
        if (Math.abs(value) > 0.1) {
            examples.push({ x, y, label: value > 0 ? 1 : 0 });
        }
    }
    return examples;
};
