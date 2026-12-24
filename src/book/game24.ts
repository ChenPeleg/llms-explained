export interface Term {
    value: number;
    text: string;
}

export const start = (numbers: number[]): Term[] =>
    numbers.map((value) => ({ value, text: String(value) }));

export const isSolved = (terms: Term[]) =>
    terms.length === 1 && Math.abs(terms[0].value - 24) < 1e-9;

/** All positions that one calculation with two of the terms leads to. */
export const nextPositions = (terms: Term[]): Term[][] => {
    const result: Term[][] = [];
    for (let i = 0; i < terms.length; i++) {
        for (let j = i + 1; j < terms.length; j++) {
            const [a, b] = [terms[i], terms[j]];
            const rest = terms.filter((_, k) => k !== i && k !== j);
            const add = (value: number, text: string) =>
                result.push([...rest, { value, text: `(${text})` }]);
            add(a.value + b.value, `${a.text} + ${b.text}`);
            add(a.value * b.value, `${a.text} × ${b.text}`);
            add(a.value - b.value, `${a.text} − ${b.text}`);
            add(b.value - a.value, `${b.text} − ${a.text}`);
            if (b.value) add(a.value / b.value, `${a.text} ÷ ${b.text}`);
            if (a.value) add(b.value / a.value, `${b.text} ÷ ${a.text}`);
        }
    }
    return result;
};

/** Tries every path and steps back at dead ends. */
export const searchAll = (numbers: number[]) => {
    let positions = 0;
    let solution: string | undefined;
    const visit = (terms: Term[]): boolean => {
        positions++;
        if (terms.length === 1) {
            if (!isSolved(terms)) return false;
            solution = terms[0].text.slice(1, -1);
            return true;
        }
        return nextPositions(terms).some(visit);
    };
    visit(start(numbers));
    return { positions, solution };
};

/** One path of random calculations, without ever going back. */
export const tryOnce = (numbers: number[], random: () => number): Term => {
    let terms = start(numbers);
    while (terms.length > 1) {
        const options = nextPositions(terms);
        terms = options[Math.floor(random() * options.length)];
    }
    return terms[0];
};
