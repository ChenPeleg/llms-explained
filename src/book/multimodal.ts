import { dot, seededRandom, softmax } from './math';

/** Squares an image is cut into. Partly filled ones at the edge count too. */
export const imageTokens = (width: number, height: number, patch: number) =>
    Math.ceil(width / patch) * Math.ceil(height / patch);

const DIMENSIONS = 3;
const SHARPNESS = 4;

export interface Pairs {
    images: number[][];
    texts: number[][];
}

const normalise = (vector: number[]) => {
    const length = Math.sqrt(dot(vector, vector)) || 1;
    return vector.map((v) => v / length);
};

export const startPairs = (count: number, seed: number): Pairs => {
    const random = seededRandom(seed);
    const vectors = () =>
        Array.from({ length: count }, () =>
            normalise(Array.from({ length: DIMENSIONS }, () => random() - 0.5))
        );
    return { images: vectors(), texts: vectors() };
};

export const similarities = ({ images, texts }: Pairs) =>
    images.map((image) => texts.map((text) => dot(image, text)));

/** For each image, how strongly each text is chosen. */
export const matches = (pairs: Pairs) =>
    similarities(pairs).map((row) => softmax(row.map((s) => s * SHARPNESS)));

/** One step of contrastive training: matching pairs together, others apart. */
export const pullAndPush = (pairs: Pairs, rate = 0.3): Pairs => {
    const table = similarities(pairs).map((row) =>
        row.map((s) => s * SHARPNESS)
    );
    const byImage = table.map(softmax);
    const byText = table.map((_, j) => softmax(table.map((row) => row[j])));
    const error = table.map((row, i) =>
        row.map((_, j) => byImage[i][j] + byText[j][i] - (i === j ? 2 : 0))
    );
    const move = (own: number[], others: number[][], errors: number[]) =>
        normalise(
            own.map(
                (v, d) =>
                    v -
                    rate *
                        dot(
                            errors,
                            others.map((other) => other[d])
                        )
            )
        );
    return {
        images: pairs.images.map((v, i) => move(v, pairs.texts, error[i])),
        texts: pairs.texts.map((v, j) =>
            move(
                v,
                pairs.images,
                error.map((row) => row[j])
            )
        ),
    };
};

/** Sum of sine waves; `tones` are pairs of vibrations per window and loudness. */
export const mixTones = (tones: [number, number][], samples: number) =>
    Array.from({ length: samples }, (_, i) =>
        tones.reduce(
            (total, [frequency, loudness]) =>
                total +
                loudness * Math.sin((2 * Math.PI * frequency * i) / samples),
            0
        )
    );

/** Loudness of the frequencies 1 to `highest` in a wave (Fourier transform). */
export const spectrum = (wave: number[], highest: number) =>
    Array.from({ length: highest }, (_, k) => {
        let [real, imaginary] = [0, 0];
        wave.forEach((value, i) => {
            const angle = (2 * Math.PI * (k + 1) * i) / wave.length;
            real += value * Math.cos(angle);
            imaginary -= value * Math.sin(angle);
        });
        return (2 * Math.hypot(real, imaginary)) / wave.length;
    });

export const gaussianNoise = (count: number, seed: number) => {
    const random = seededRandom(seed);
    return Array.from(
        { length: count },
        () =>
            Math.sqrt(-2 * Math.log(1 - random())) *
            Math.cos(2 * Math.PI * random())
    );
};

/** Forward step of diffusion: `kept` is the share alpha-bar of the picture. */
export const addNoise = (picture: number[], noise: number[], kept: number) =>
    picture.map(
        (value, i) => Math.sqrt(kept) * value + Math.sqrt(1 - kept) * noise[i]
    );

/** Picture that results when the noise is thought to be `noise`. */
export const removeNoise = (noisy: number[], noise: number[], kept: number) =>
    noisy.map(
        (value, i) => (value - Math.sqrt(1 - kept) * noise[i]) / Math.sqrt(kept)
    );
