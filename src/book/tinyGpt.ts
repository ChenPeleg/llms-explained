import { sampleIndex, softmax } from './math';

/** A matrix with its gradient. Rows are tokens, columns are features. */
export interface Matrix {
    rows: number;
    columns: number;
    data: Float32Array;
    gradient: Float32Array;
}

const matrix = (rows: number, columns: number): Matrix => ({
    rows,
    columns,
    data: new Float32Array(rows * columns),
    gradient: new Float32Array(rows * columns),
});

/** Remembers how to undo each calculation, for backpropagation. */
type Tape = (() => void)[];

/** a × b, or a × bᵀ. */
const multiply = (tape: Tape, a: Matrix, b: Matrix, transposed = false) => {
    const columns = transposed ? b.rows : b.columns;
    const inner = a.columns;
    const result = matrix(a.rows, columns);
    // Position of entry (k, j) of b in its data.
    const [stepK, stepJ] = transposed ? [1, inner] : [b.columns, 1];
    const each = (
        visit: (out: number, left: number, right: number) => void
    ) => {
        for (let i = 0; i < a.rows; i++) {
            for (let k = 0; k < inner; k++) {
                for (let j = 0; j < columns; j++) {
                    visit(
                        i * columns + j,
                        i * inner + k,
                        k * stepK + j * stepJ
                    );
                }
            }
        }
    };
    each((out, left, right) => {
        result.data[out] += a.data[left] * b.data[right];
    });
    tape.push(() =>
        each((out, left, right) => {
            const g = result.gradient[out];
            a.gradient[left] += g * b.data[right];
            b.gradient[right] += g * a.data[left];
        })
    );
    return result;
};

const add = (tape: Tape, a: Matrix, b: Matrix) => {
    const result = matrix(a.rows, a.columns);
    for (let i = 0; i < a.data.length; i++) {
        result.data[i] = a.data[i] + b.data[i];
    }
    tape.push(() => {
        for (let i = 0; i < a.data.length; i++) {
            a.gradient[i] += result.gradient[i];
            b.gradient[i] += result.gradient[i];
        }
    });
    return result;
};

const relu = (tape: Tape, a: Matrix) => {
    const result = matrix(a.rows, a.columns);
    for (let i = 0; i < a.data.length; i++) {
        result.data[i] = Math.max(0, a.data[i]);
    }
    tape.push(() => {
        for (let i = 0; i < a.data.length; i++) {
            if (a.data[i] > 0) a.gradient[i] += result.gradient[i];
        }
    });
    return result;
};

/** Rows of a table, one for each index. */
const lookUp = (tape: Tape, table: Matrix, indices: number[]) => {
    const { columns } = table;
    const result = matrix(indices.length, columns);
    indices.forEach((index, i) => {
        const row = index * columns;
        result.data.set(table.data.subarray(row, row + columns), i * columns);
    });
    tape.push(() =>
        indices.forEach((index, i) => {
            for (let c = 0; c < columns; c++) {
                table.gradient[index * columns + c] +=
                    result.gradient[i * columns + c];
            }
        })
    );
    return result;
};

/** Scales every row to a root mean square of 1 (RMSNorm). */
const normalise = (tape: Tape, a: Matrix) => {
    const { rows, columns } = a;
    const result = matrix(rows, columns);
    const sizes = Array.from({ length: rows }, (_, r) => {
        let squares = 1e-5;
        for (let c = 0; c < columns; c++) {
            squares += a.data[r * columns + c] ** 2 / columns;
        }
        return Math.sqrt(squares);
    });
    for (let i = 0; i < a.data.length; i++) {
        result.data[i] = a.data[i] / sizes[Math.floor(i / columns)];
    }
    tape.push(() => {
        for (let r = 0; r < rows; r++) {
            let along = 0;
            for (let c = 0; c < columns; c++) {
                const i = r * columns + c;
                along += (result.gradient[i] * result.data[i]) / columns;
            }
            for (let c = 0; c < columns; c++) {
                const i = r * columns + c;
                a.gradient[i] +=
                    (result.gradient[i] - along * result.data[i]) / sizes[r];
            }
        }
    });
    return result;
};

/** Attention weights from scores, with later tokens hidden. */
const causalSoftmax = (tape: Tape, scores: Matrix, scale: number) => {
    const { rows, columns } = scores;
    const result = matrix(rows, columns);
    for (let r = 0; r < rows; r++) {
        const start = r * columns;
        const visible = scores.data.subarray(start, start + r + 1);
        result.data.set(softmax(Array.from(visible, (s) => s * scale)), start);
    }
    tape.push(() => {
        for (let r = 0; r < rows; r++) {
            const start = r * columns;
            let mean = 0;
            for (let i = start; i <= start + r; i++) {
                mean += result.gradient[i] * result.data[i];
            }
            for (let i = start; i <= start + r; i++) {
                scores.gradient[i] +=
                    scale * result.data[i] * (result.gradient[i] - mean);
            }
        }
    });
    return result;
};

export interface GptSettings {
    context: number;
    width: number;
    heads: number;
    layers: number;
}

interface Layer {
    heads: { query: Matrix; key: Matrix; value: Matrix; output: Matrix }[];
    widen: Matrix;
    narrow: Matrix;
}

export interface TinyGpt {
    characters: string[];
    settings: GptSettings;
    tokens: Matrix;
    positions: Matrix;
    layers: Layer[];
    output: Matrix;
    /** All the matrices above, for training. */
    parameters: Matrix[];
    /** Memory of the Adam optimizer: mean and mean square of the gradients. */
    memory: { mean: Float32Array; square: Float32Array }[];
    step: number;
}

export const createGpt = (
    text: string,
    settings: GptSettings,
    random: () => number
): TinyGpt => {
    const { context, width, heads, layers: count } = settings;
    const characters = [...new Set(text)].sort();
    const parameters: Matrix[] = [];
    const weights = (rows: number, columns: number, size = 1) => {
        const result = matrix(rows, columns);
        const limit = size * Math.sqrt(3 / rows);
        for (let i = 0; i < result.data.length; i++) {
            result.data[i] = (random() * 2 - 1) * limit;
        }
        parameters.push(result);
        return result;
    };
    const headWidth = width / heads;
    // Residual branches start small, so that training begins calmly.
    const quiet = 0.3 / Math.sqrt(count);
    const tokens = weights(characters.length, width);
    const positions = weights(context, width, 0.5);
    const layers = Array.from({ length: count }, () => ({
        heads: Array.from({ length: heads }, () => ({
            query: weights(width, headWidth),
            key: weights(width, headWidth),
            value: weights(width, headWidth),
            output: weights(headWidth, width, quiet),
        })),
        widen: weights(width, 4 * width),
        narrow: weights(4 * width, width, quiet),
    }));
    const output = weights(width, characters.length, 0.1);
    return {
        characters,
        settings,
        tokens,
        positions,
        layers,
        output,
        parameters,
        memory: parameters.map(({ data }) => ({
            mean: new Float32Array(data.length),
            square: new Float32Array(data.length),
        })),
        step: 0,
    };
};

export const parameterCount = (model: TinyGpt) =>
    model.parameters.reduce((total, { data }) => total + data.length, 0);

/** The whole model: scores for the next character at every position. */
const forward = (model: TinyGpt, ids: number[], tape: Tape) => {
    const { settings, layers } = model;
    const scale = 1 / Math.sqrt(settings.width / settings.heads);
    const attention: Matrix[][] = [];
    let x = add(
        tape,
        lookUp(tape, model.tokens, ids),
        lookUp(
            tape,
            model.positions,
            ids.map((_, i) => i)
        )
    );
    for (const { heads, widen, narrow } of layers) {
        const before = normalise(tape, x);
        const weightsOfLayer: Matrix[] = [];
        for (const { query, key, value, output } of heads) {
            const scores = multiply(
                tape,
                multiply(tape, before, query),
                multiply(tape, before, key),
                true
            );
            const weights = causalSoftmax(tape, scores, scale);
            weightsOfLayer.push(weights);
            const mixed = multiply(
                tape,
                weights,
                multiply(tape, before, value)
            );
            x = add(tape, x, multiply(tape, mixed, output));
        }
        attention.push(weightsOfLayer);
        const wide = multiply(tape, normalise(tape, x), widen);
        x = add(tape, x, multiply(tape, relu(tape, wide), narrow));
    }
    const logits = multiply(tape, normalise(tape, x), model.output);
    return { logits, attention };
};

/** Mean cross-entropy of a piece of text; adds up gradients if asked to. */
export const gptLoss = (
    model: TinyGpt,
    ids: number[],
    targets: number[],
    learn = false
) => {
    const tape: Tape = [];
    const { logits } = forward(model, ids, tape);
    const { columns } = logits;
    let loss = 0;
    targets.forEach((target, r) => {
        const start = r * columns;
        const chances = softmax(
            Array.from(logits.data.subarray(start, start + columns))
        );
        loss -= Math.log(Math.max(1e-12, chances[target])) / targets.length;
        chances.forEach((p, c) => {
            logits.gradient[start + c] =
                (p - (c === target ? 1 : 0)) / targets.length;
        });
    });
    if (learn) for (const undo of tape.reverse()) undo();
    return loss;
};

export const encode = (model: TinyGpt, text: string) =>
    [...text]
        .map((character) => model.characters.indexOf(character))
        .filter((id) => id >= 0);

/** One training step with Adam on random pieces of the text. Changes `model`. */
export const trainGpt = (
    model: TinyGpt,
    ids: number[],
    batch: number,
    rate: number,
    random: () => number
) => {
    const { context } = model.settings;
    const length = Math.min(context, ids.length - 1);
    for (const { gradient } of model.parameters) gradient.fill(0);
    let loss = 0;
    for (let i = 0; i < batch; i++) {
        const start = Math.floor(random() * (ids.length - length));
        loss +=
            gptLoss(
                model,
                ids.slice(start, start + length),
                ids.slice(start + 1, start + length + 1),
                true
            ) / batch;
    }
    model.step++;
    const correctMean = 1 - 0.9 ** model.step;
    const correctSquare = 1 - 0.99 ** model.step;
    model.parameters.forEach(({ data, gradient }, p) => {
        const { mean, square } = model.memory[p];
        for (let i = 0; i < data.length; i++) {
            const g = gradient[i] / batch;
            mean[i] = 0.9 * mean[i] + 0.1 * g;
            square[i] = 0.99 * square[i] + 0.01 * g * g;
            data[i] -=
                (rate * (mean[i] / correctMean)) /
                (Math.sqrt(square[i] / correctSquare) + 1e-8);
        }
    });
    return loss;
};

/** Lets the model continue a text, one character at a time. */
export const writeGpt = (
    model: TinyGpt,
    prompt: string,
    length: number,
    temperature: number,
    random: () => number
) => {
    const ids = encode(model, prompt);
    // Without a usable prompt, begin with any character.
    if (!ids.length) {
        ids.push(Math.floor(random() * model.characters.length));
    }
    const { context } = model.settings;
    const written: number[] = [];
    for (let i = 0; i < length; i++) {
        const { logits } = forward(model, ids.slice(-context), []);
        const last = logits.data.subarray(-logits.columns);
        const chances = softmax(Array.from(last, (s) => s / temperature));
        const next = sampleIndex(chances, random());
        ids.push(next);
        written.push(next);
    }
    return written.map((id) => model.characters[id]).join('');
};
