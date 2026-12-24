/** Least-squares fit of a polynomial in the Chebyshev basis on [-1, 1]. */
export const fitPolynomial = (
    points: [x: number, y: number][],
    degree: number
) => {
    const size = degree + 1;
    const basis = (x: number) => {
        const values = [1, x];
        while (values.length < size) {
            values.push(
                2 * x * values[values.length - 1] - values[values.length - 2]
            );
        }
        return values.slice(0, size);
    };
    const rows = points.map(([x]) => basis(x));
    // Normal equations with a trace of ridge, solved by elimination.
    const system = Array.from({ length: size }, (_, i) => [
        ...Array.from(
            { length: size },
            (_, j) =>
                rows.reduce((sum, row) => sum + row[i] * row[j], 0) +
                (i === j ? 1e-9 : 0)
        ),
        rows.reduce((sum, row, k) => sum + row[i] * points[k][1], 0),
    ]);
    for (let i = 0; i < size; i++) {
        let pivot = i;
        for (let r = i + 1; r < size; r++) {
            if (Math.abs(system[r][i]) > Math.abs(system[pivot][i])) pivot = r;
        }
        [system[i], system[pivot]] = [system[pivot], system[i]];
        for (let r = 0; r < size; r++) {
            if (r === i) continue;
            const factor = system[r][i] / system[i][i];
            for (let c = i; c <= size; c++) {
                system[r][c] -= factor * system[i][c];
            }
        }
    }
    const coefficients = system.map((row, i) => row[size] / row[i]);
    return (x: number) =>
        basis(x).reduce((sum, value, i) => sum + value * coefficients[i], 0);
};
