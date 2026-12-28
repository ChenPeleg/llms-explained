import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { addNoise, gaussianNoise, removeNoise } from '../multimodal';
import { Frame, Slider } from './kit';

const PICTURE = [
    '................',
    '.....######.....',
    '...##########...',
    '..############..',
    '..############..',
    '.####..##..####.',
    '.####..##..####.',
    '.##############.',
    '.##############.',
    '.###.######.###.',
    '.####......####.',
    '..####....####..',
    '..############..',
    '...##########...',
    '.....######.....',
    '................',
]
    .join('')
    .split('')
    .map((c) => (c === '#' ? 1 : -1));
const SIDE = 16;
const NOISE = gaussianNoise(PICTURE.length, 3);
const MISTAKE = gaussianNoise(PICTURE.length, 11);
const STEPS = 50;

const Pixels = ({ label, values }: { label: string; values: number[] }) => (
    <figure>
        <svg
            viewBox={`0 0 ${SIDE} ${SIDE}`}
            shapeRendering="crispEdges"
            className="w-full rounded"
            role="img"
            aria-label={label}
        >
            {values.map((value, i) => {
                const grey = Math.round(
                    Math.min(1, Math.max(0, (value + 1.5) / 3)) * 255
                );
                return (
                    <rect
                        key={i}
                        x={i % SIDE}
                        y={Math.floor(i / SIDE)}
                        width="1"
                        height="1"
                        fill={`rgb(${grey} ${grey} ${grey})`}
                    />
                );
            })}
        </svg>
        <figcaption className="mt-1 text-center text-sm">{label}</figcaption>
    </figure>
);

const NoiseSteps = () => {
    const { l } = useLocalized();
    const [step, setStep] = useState(20);
    const [error, setError] = useState(0.2);
    const kept = Math.max(0.002, Math.cos((step / STEPS) * (Math.PI / 2)) ** 2);
    const noisy = addNoise(PICTURE, NOISE, kept);
    const guess = NOISE.map(
        (n, i) => Math.sqrt(1 - error ** 2) * n + error * MISTAKE[i]
    );

    return (
        <Frame
            title={l('Into the noise and back', 'אל הרעש ובחזרה')}
            hint={l(
                'Here the noise is known. A real model has to guess it from the noisy picture.',
                'כאן הרעש ידוע. מודל אמיתי צריך לנחש אותו מתוך התמונה הרועשת.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Noise added, in steps', 'רעש שנוסף, בצעדים')}
                    value={step}
                    min={0}
                    max={STEPS}
                    onChange={setStep}
                />
                <Slider
                    label={l('Error in guessing the noise', 'טעות בניחוש הרעש')}
                    value={error}
                    min={0}
                    max={1}
                    step={0.1}
                    format={(v) => percent(v)}
                    onChange={setError}
                />
            </div>
            <div className="grid grid-cols-3 gap-3">
                <Pixels
                    label={l('Noisy picture', 'תמונה רועשת')}
                    values={noisy}
                />
                <Pixels
                    label={l('Guessed noise', 'הרעש שנוחש')}
                    values={guess}
                />
                <Pixels
                    label={l('Noise removed', 'אחרי הסרת הרעש')}
                    values={removeNoise(noisy, guess, kept)}
                />
            </div>
            <p className="mt-4 text-sm">
                {l(
                    'With little noise, even a rough guess is enough. With a lot of noise, a small error spoils everything. That is why generating takes many small steps.',
                    'כשיש מעט רעש, מספיק ניחוש גס. כשיש הרבה רעש, טעות קטנה מקלקלת הכול. לכן יוצרים תמונה בהרבה צעדים קטנים.'
                )}
            </p>
        </Frame>
    );
};

export default NoiseSteps;
