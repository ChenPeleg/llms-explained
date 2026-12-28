import { dot, seededRandom, softmax } from './math';

const relu = (x: number) => Math.max(0, x);

export interface Sentence {
    /** Contains a kind word, a harsh word, a "not". */
    kind: number;
    harsh: number;
    not: number;
}

/** Four hidden neurons of a hand-built network that recognises praise. */
export const praiseNeurons = ({ kind, harsh, not }: Sentence) => [
    kind,
    harsh,
    relu(kind + not - 1),
    relu(harsh + not - 1),
];

const PRAISE_WEIGHTS = [1, -1, -2, 2];

/** Positive for praise, negative for criticism. `off` neurons are silenced. */
export const praiseScore = (sentence: Sentence, off: boolean[]) =>
    dot(
        praiseNeurons(sentence).map((v, i) => (off[i] ? 0 : v)),
        PRAISE_WEIGHTS
    );

export interface Dot {
    x: number;
    y: number;
    group: boolean;
}

/** Word vectors in a plane; deeper layers pull the two groups apart. */
export const layerDots = (separation: number, shuffled: boolean): Dot[] => {
    const random = seededRandom(7);
    const noise = () => random() + random() + random() - 1.5;
    const angle = 0.6;
    return Array.from({ length: 40 }, (_, i) => {
        const group = i % 2 === 0;
        const shift = (group ? 1 : -1) * separation;
        const dotted = {
            x: noise() + shift * Math.cos(angle),
            y: noise() + shift * Math.sin(angle),
        };
        const label = random() < 0.5;
        return { ...dotted, group: shuffled ? label : group };
    });
};

/** Share of dots on the right side of a line through the centre. */
export const probeAccuracy = (dots: Dot[], degrees: number) => {
    const a = (degrees * Math.PI) / 180;
    const right = dots.filter(
        ({ x, y, group }) => x * Math.cos(a) + y * Math.sin(a) > 0 === group
    ).length;
    return right / dots.length;
};

export const bestProbe = (dots: Dot[]) => {
    let best = 0;
    for (let d = 1; d < 360; d++) {
        if (probeAccuracy(dots, d) > probeAccuracy(dots, best)) best = d;
    }
    return best;
};

/** `count` directions spread evenly over a circle. */
export const directions = (count: number) =>
    Array.from({ length: count }, (_, i) => [
        Math.cos((2 * Math.PI * i) / count),
        Math.sin((2 * Math.PI * i) / count),
    ]);

/** Adds up the directions of the active features. */
export const mix = (dictionary: number[][], strengths: number[]) =>
    dictionary[0].map((_, d) =>
        dictionary.reduce((total, v, i) => total + strengths[i] * v[d], 0)
    );

/**
 * Finds few strengths that explain a vector: squared error plus `sparsity`
 * times the sum of the strengths (iterative soft thresholding).
 */
export const explain = (
    vector: number[],
    dictionary: number[][],
    sparsity: number
) => {
    const rate = 0.15;
    let strengths = dictionary.map(() => 0);
    for (let step = 0; step < 600; step++) {
        const rebuilt = mix(dictionary, strengths);
        const rest = vector.map((v, d) => v - rebuilt[d]);
        strengths = strengths.map((s, i) =>
            relu(s + rate * (dot(dictionary[i], rest) - sparsity))
        );
    }
    return strengths;
};

export const FACT_LAYERS = 6;
const LOOK_UP = 2;
const CARRY = 4;

interface State {
    name: string;
    city?: string;
}

/**
 * A hand-built "model" for "The <landmark> is in". Layer 2 looks the city up
 * at the name, layer 4 carries it to the last word. States are saved before
 * every layer; one of them can be replaced.
 */
export const runFact = (
    landmark: string,
    cities: Record<string, string>,
    patch?: { layer: number; place: number; state: State }
) => {
    const EMPTY: State = { name: '' };
    let places: State[] = [EMPTY, { name: landmark }, EMPTY, EMPTY];
    const saved: State[][] = [];
    for (let layer = 0; layer < FACT_LAYERS; layer++) {
        if (patch?.layer === layer) {
            places = places.map((s, i) =>
                i === patch.place ? patch.state : s
            );
        }
        saved.push(places);
        if (layer === LOOK_UP) {
            places = places.map((s) => ({ ...s, city: cities[s.name] }));
        }
        if (layer === CARRY) {
            const { city } = places[1];
            places = places.map((s, i) => (i === 3 ? { ...s, city } : s));
        }
    }
    return { answer: places[3].city, saved };
};

/** Chances of the next word after pushing by `strength` along a direction. */
export const steer = (base: number[], pull: number[], strength: number) =>
    softmax(base.map((b, i) => b + strength * pull[i]));
