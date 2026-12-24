export interface TreeNode {
    word: string;
    probability: number;
    next?: TreeNode[];
}

export interface Beam {
    words: string[];
    probability: number;
    /** Positions of the chosen children, from the root. */
    path: number[];
}

/** The surviving beams after every level of the tree. */
export const beamSearch = (tree: TreeNode[], width: number): Beam[][] => {
    const levels: Beam[][] = [];
    let beams: (Beam & { next: TreeNode[] })[] = [
        { words: [], probability: 1, path: [], next: tree },
    ];
    while (beams.some(({ next }) => next.length)) {
        beams = beams
            .flatMap((beam) =>
                beam.next.map((node, i) => ({
                    words: [...beam.words, node.word],
                    probability: beam.probability * node.probability,
                    path: [...beam.path, i],
                    next: node.next ?? [],
                }))
            )
            .sort((a, b) => b.probability - a.probability)
            .slice(0, width);
        levels.push(
            beams.map(({ words, probability, path }) => ({
                words,
                probability,
                path,
            }))
        );
    }
    return levels;
};
