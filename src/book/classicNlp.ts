import { sampleIndex } from './math';

export const tokenize = (text: string): string[] =>
    text.toLowerCase().match(/[\p{L}\p{N}'"]+|[.,!?]/gu) ?? [];

const onlyWords = (text: string) =>
    tokenize(text).filter((token) => !/^[.,!?]$/.test(token));

const countOf = (items: string[]) => {
    const counts = new Map<string, number>();
    for (const item of items) counts.set(item, (counts.get(item) ?? 0) + 1);
    return counts;
};

/** For every context of `n - 1` tokens, the tokens that followed it. */
export const trainNGram = (tokens: string[], n: number) => {
    const table = new Map<string, Map<string, number>>();
    for (let i = n - 1; i < tokens.length; i++) {
        const context = tokens.slice(i - n + 1, i).join(' ');
        const next = table.get(context) ?? new Map<string, number>();
        next.set(tokens[i], (next.get(tokens[i]) ?? 0) + 1);
        table.set(context, next);
    }
    return table;
};

/** Writes from the model, starting with the first words of its text. */
export const generateNGram = (
    tokens: string[],
    n: number,
    length: number,
    random: () => number
) => {
    const table = trainNGram(tokens, n);
    const output = tokens.slice(0, n - 1);
    while (output.length < length) {
        const context = n > 1 ? output.slice(1 - n).join(' ') : '';
        const next = table.get(context);
        if (!next) break;
        const total = [...next.values()].reduce((a, b) => a + b, 0);
        output.push(
            [...next.keys()][
                sampleIndex(
                    [...next.values()].map((count) => count / total),
                    random()
                )
            ]
        );
    }
    return output;
};

export interface TfidfRow {
    word: string;
    count: number;
    documents: number;
    score: number;
}

/** Words of one document with their TF-IDF in the collection, best first. */
export const tfidf = (documents: string[], index: number): TfidfRow[] => {
    const sets = documents.map((document) => new Set(onlyWords(document)));
    return [...countOf(onlyWords(documents[index]))]
        .map(([word, count]) => {
            const containing = sets.filter((set) => set.has(word)).length;
            return {
                word,
                count,
                documents: containing,
                score: count * Math.log(documents.length / containing),
            };
        })
        .sort((a, b) => b.score - a.score);
};

/**
 * Naive Bayes with add-one smoothing for two categories. Votes are log
 * ratios: positive speaks for the first category.
 */
export const naiveBayes = (first: string[], second: string[]) => {
    const [a, b] = [first, second].map((texts) =>
        countOf(texts.flatMap(onlyWords))
    );
    const vocabulary = new Set([...a.keys(), ...b.keys()]);
    const total = (counts: Map<string, number>) =>
        [...counts.values()].reduce((x, y) => x + y, 0) + vocabulary.size;
    const [totalA, totalB] = [total(a), total(b)];

    return (text: string) => {
        const votes = onlyWords(text).map((word) => ({
            word,
            vote: vocabulary.has(word)
                ? Math.log(((a.get(word) ?? 0) + 1) / totalA) -
                  Math.log(((b.get(word) ?? 0) + 1) / totalB)
                : undefined,
        }));
        const logOdds =
            Math.log(first.length / second.length) +
            votes.reduce((sum, { vote = 0 }) => sum + vote, 0);
        return { votes, probability: 1 / (1 + Math.exp(-logOdds)) };
    };
};
