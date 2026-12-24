export interface Piece {
    text: number;
    length: number;
}

/** One text per row; the tail of longer texts is cut into further rows. */
export const padRows = (lengths: number[], width: number): Piece[][] =>
    lengths.flatMap((length, text) =>
        Array.from({ length: Math.ceil(length / width) }, (_, i) => [
            { text, length: Math.min(width, length - i * width) },
        ])
    );

/** All texts in one stream that is cut into rows. */
export const packRows = (lengths: number[], width: number): Piece[][] => {
    const rows: Piece[][] = [[]];
    let free = width;
    lengths.forEach((length, text) => {
        while (length > 0) {
            if (free === 0) {
                rows.push([]);
                free = width;
            }
            const part = Math.min(free, length);
            rows[rows.length - 1].push({ text, length: part });
            free -= part;
            length -= part;
        }
    });
    return rows;
};

export const wasted = (rows: Piece[][], width: number) =>
    1 -
    rows.flat().reduce((sum, { length }) => sum + length, 0) /
        (rows.length * width);
