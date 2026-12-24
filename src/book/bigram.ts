import { sampleIndex, softmax } from './math';

/**
 * A one-layer network that predicts the next character from the current one,
 * trained by full-batch gradient descent on the cross-entropy loss.
 */
export interface Bigram {
    characters: string[];
    /** Rows: current character. Columns: scores for the next one. */
    weights: number[][];
}

export const createBigram = (text: string, random: () => number): Bigram => {
    const characters = [...new Set(text)].sort();
    return {
        characters,
        weights: characters.map(() =>
            characters.map(() => (random() - 0.5) * 2)
        ),
    };
};

/** How often each character follows each other one. */
export const countNext = (text: string, characters: string[]) => {
    const index = new Map(characters.map((c, i) => [c, i]));
    const counts = characters.map(() => characters.map(() => 0));
    for (let i = 0; i < text.length - 1; i++) {
        counts[index.get(text[i])!][index.get(text[i + 1])!]++;
    }
    return counts;
};

/** One step of gradient descent; returns the new model and the old loss. */
export const trainStep = (
    { characters, weights }: Bigram,
    counts: number[][],
    learningRate: number
): { model: Bigram; loss: number } => {
    const total = counts.flat().reduce((a, b) => a + b, 0);
    let loss = 0;
    const next = weights.map((row, i) => {
        const probabilities = softmax(row);
        const rowTotal = counts[i].reduce((a, b) => a + b, 0);
        return row.map((weight, j) => {
            loss -= (counts[i][j] / total) * Math.log(probabilities[j]);
            const gradient =
                (rowTotal * probabilities[j] - counts[i][j]) / total;
            return weight - learningRate * gradient;
        });
    });
    return { model: { characters, weights: next }, loss };
};

export const writeText = (
    { characters, weights }: Bigram,
    length: number,
    random: () => number
) => {
    let current = Math.max(0, characters.indexOf(' '));
    let text = '';
    for (let i = 0; i < length; i++) {
        current = sampleIndex(softmax(weights[current]), random());
        text += characters[current];
    }
    return text.trim();
};
