import { tokenize } from './classicNlp';

/** Overlapping groups of `size` words. */
export const shingles = (text: string, size = 3): Set<string> => {
    const words = tokenize(text).filter((word) => /[\p{L}\p{N}]/u.test(word));
    const result = new Set<string>();
    for (let i = 0; i + size <= words.length; i++) {
        result.add(words.slice(i, i + size).join(' '));
    }
    return result;
};

export const jaccard = (a: Set<string>, b: Set<string>) => {
    const shared = [...a].filter((item) => b.has(item)).length;
    const all = a.size + b.size - shared;
    return all ? shared / all : 0;
};

/** A 32-bit hash that differs for every seed (FNV-1a with a final mix). */
const hash = (text: string, seed: number) => {
    let h = 0x811c9dc5 ^ Math.imul(seed + 1, 0x9e3779b1);
    for (let i = 0; i < text.length; i++) {
        h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
    }
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
    return (h ^ (h >>> 16)) >>> 0;
};

/** The smallest hash of all items, for each of `length` hash functions. */
export const minHash = (items: Set<string>, length: number) =>
    Array.from({ length }, (_, seed) =>
        [...items].reduce(
            (least, item) => Math.min(least, hash(item, seed)),
            Infinity
        )
    );

export const signatureMatch = (a: number[], b: number[]) =>
    a.filter((value, i) => value === b[i] && value !== Infinity).length /
    a.length;
