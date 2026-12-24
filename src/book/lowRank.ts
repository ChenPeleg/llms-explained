/**
 * The best approximation of a matrix as a product B·A of the given rank, found
 * by repeated power iteration (a small singular value decomposition).
 */
export const lowRankApproximation = (matrix: number[][], rank: number) => {
    const rest = matrix.map((row) => [...row]);
    const columns = matrix[0].length;
    const result = matrix.map((row) => row.map(() => 0));
    for (let r = 0; r < rank; r++) {
        let v = Array.from({ length: columns }, (_, i) => 1 + (i % 3) * 0.1);
        let u: number[] = [];
        for (let step = 0; step < 60; step++) {
            u = rest.map((row) => row.reduce((s, x, j) => s + x * v[j], 0));
            v = v.map((_, j) =>
                rest.reduce((s, row, i) => s + row[j] * u[i], 0)
            );
            const length = Math.hypot(...v);
            if (length < 1e-9) return result;
            v = v.map((x) => x / length);
        }
        u = rest.map((row) => row.reduce((s, x, j) => s + x * v[j], 0));
        for (let i = 0; i < rest.length; i++) {
            for (let j = 0; j < columns; j++) {
                const part = u[i] * v[j];
                result[i][j] += part;
                rest[i][j] -= part;
            }
        }
    }
    return result;
};

/** Length of the difference relative to the length of the original. */
export const relativeError = (original: number[][], other: number[][]) =>
    Math.hypot(
        ...original.flatMap((row, i) => row.map((x, j) => x - other[i][j]))
    ) / Math.hypot(...original.flat());
