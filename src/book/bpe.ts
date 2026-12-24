export interface Word {
    pieces: string[];
    count: number;
}

export interface Pair {
    left: string;
    right: string;
    count: number;
}

/** Splits text into words with their counts, each word split to characters. */
export const toWords = (text: string): Word[] => {
    const counts = new Map<string, number>();
    for (const word of text.split(/\s+/).filter(Boolean)) {
        counts.set(word, (counts.get(word) ?? 0) + 1);
    }
    return [...counts].map(([word, count]) => ({
        pieces: Array.from(word),
        count,
    }));
};

/** All neighbouring pairs, the most frequent first; ties keep text order. */
export const countPairs = (words: Word[]): Pair[] => {
    const pairs = new Map<string, Pair>();
    for (const { pieces, count } of words) {
        for (let i = 0; i < pieces.length - 1; i++) {
            const key = `${pieces[i]} ${pieces[i + 1]}`;
            const pair = pairs.get(key);
            if (pair) pair.count += count;
            else
                pairs.set(key, {
                    left: pieces[i],
                    right: pieces[i + 1],
                    count,
                });
        }
    }
    return [...pairs.values()].sort((a, b) => b.count - a.count);
};

export const mergePair = (
    words: Word[],
    { left, right }: Pick<Pair, 'left' | 'right'>
): Word[] =>
    words.map(({ pieces, count }) => {
        const merged: string[] = [];
        for (let i = 0; i < pieces.length; i++) {
            if (pieces[i] === left && pieces[i + 1] === right) {
                merged.push(left + right);
                i++;
            } else {
                merged.push(pieces[i]);
            }
        }
        return { pieces: merged, count };
    });
