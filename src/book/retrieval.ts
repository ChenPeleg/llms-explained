/** Counts groups of three letters, with a space at the edges of each word. */
export const letterGroups = (text: string): Map<string, number> => {
    const counts = new Map<string, number>();
    for (const word of text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []) {
        const padded = ` ${word} `;
        for (let i = 0; i + 3 <= padded.length; i++) {
            const group = padded.slice(i, i + 3);
            counts.set(group, (counts.get(group) ?? 0) + 1);
        }
    }
    return counts;
};

const length = (counts: Map<string, number>) => Math.hypot(...counts.values());

/** Cosine similarity of two weighted counts. */
const cosine = (a: Map<string, number>, b: Map<string, number>) => {
    let product = 0;
    for (const [group, count] of a) product += count * (b.get(group) ?? 0);
    return product / (length(a) * length(b) || 1);
};

/** Sections ordered by their similarity to the question. */
export const search = (question: string, sections: string[]) => {
    const all = sections.map(letterGroups);
    const rarity = (group: string) =>
        Math.log(
            (all.length + 1) / (all.filter((s) => s.has(group)).length + 0.5)
        );
    const weigh = (counts: Map<string, number>) =>
        new Map([...counts].map(([g, count]) => [g, count * rarity(g)]));
    const query = weigh(letterGroups(question));
    return sections
        .map((_, index) => ({ index, score: cosine(query, weigh(all[index])) }))
        .sort((a, b) => b.score - a.score);
};

/** Start and end (exclusive) of overlapping sections of `size` words. */
export const splitWords = (
    count: number,
    size: number,
    overlap: number
): [number, number][] => {
    const result: [number, number][] = [];
    for (let start = 0; ; start += Math.max(1, size - overlap)) {
        result.push([start, Math.min(count, start + size)]);
        if (start + size >= count) return result;
    }
};
