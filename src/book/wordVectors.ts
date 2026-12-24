import data from '../data/word-vectors.json';
import { dot } from './math';

/** Unpacks the vectors, stored as one signed byte per number. */
const unpack = () => {
    const bytes = Uint8Array.from(atob(data.vectors), (c) => c.charCodeAt(0));
    const numbers = new Int8Array(bytes.buffer);
    return new Map(
        data.words.map((word, i) => [
            word,
            normalize(
                Array.from(
                    numbers.subarray(
                        i * data.dimensions,
                        (i + 1) * data.dimensions
                    )
                )
            ),
        ])
    );
};

const normalize = (vector: number[]) => {
    const length = Math.sqrt(dot(vector, vector));
    return vector.map((value) => value / length);
};

/** Real GloVe vectors of length 1 for a few hundred common English words. */
const vectors = unpack();

/** Words shown on the map, by group, with their 2-D projection (PCA). */
export const wordMap = data.map as unknown as Record<
    keyof typeof data.map,
    [word: string, x: number, y: number][]
>;

export const words = [...vectors.keys()].sort();

export const vectorOf = (word: string) => {
    const vector = vectors.get(word);
    if (!vector) throw new Error(`No vector for "${word}"`);
    return vector;
};

/** Weighted sum of words, scaled to length 1. */
export const combine = (terms: [word: string, weight: number][]) => {
    const parts = terms.map(
        ([word, weight]) => [vectorOf(word), weight] as const
    );
    return normalize(
        parts[0][0].map((_, i) =>
            parts.reduce((total, [vector, w]) => total + vector[i] * w, 0)
        )
    );
};

export const similarity = (a: string, b: string) =>
    dot(vectorOf(a), vectorOf(b));

export const nearest = (
    vector: number[],
    count: number,
    exclude: string[] = []
) =>
    words
        .filter((word) => !exclude.includes(word))
        .map((word) => ({ word, score: dot(vector, vectorOf(word)) }))
        .sort((a, b) => b.score - a.score)
        .slice(0, count);
