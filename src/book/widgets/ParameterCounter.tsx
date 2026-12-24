import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Choice, Frame, Slider, Stat } from './kit';

interface Shape {
    layers: number;
    width: number;
}

const VOCABULARY = 50257;
const PRESETS: Record<string, Shape & { context: number }> = {
    'GPT-2 small': { layers: 12, width: 768, context: 1024 },
    'GPT-2 XL': { layers: 48, width: 1600, context: 1024 },
    'GPT-3': { layers: 96, width: 12288, context: 2048 },
};

/** Exact count for the GPT-2 design, with biases and a tied output layer. */
const countParameters = ({ layers: L, width: d }: Shape, context: number) => ({
    attention: L * (4 * d * d + 4 * d),
    feedForward: L * (8 * d * d + 5 * d),
    embeddings: (VOCABULARY + context) * d,
    normalisation: (2 * L + 1) * 2 * d,
});

const format = (count: number) =>
    count >= 1e9
        ? `${(count / 1e9).toFixed(2)} B`
        : `${(count / 1e6).toFixed(count < 1e6 ? 3 : 1)} M`;

const ParameterCounter = () => {
    const { l } = useLocalized();
    const [preset, setPreset] = useState('GPT-2 small');
    const [shape, setShape] = useState<Shape>(PRESETS[preset]);
    const counts = countParameters(shape, PRESETS[preset].context);
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const rows = [
        [l('Feed-forward', 'Feed-forward'), counts.feedForward],
        [l('Attention', 'קשב'), counts.attention],
        [l('Embeddings', 'הטמעות'), counts.embeddings],
        [l('Normalisation', 'נרמול'), counts.normalisation],
    ] as const;

    return (
        <Frame
            title={l('Parameter counter', 'מונה פרמטרים')}
            hint={l(
                'Start from a real model, then change its shape.',
                'התחילו ממודל אמיתי, ואז שנו את המבנה שלו.'
            )}
        >
            <Choice
                label={l('Model', 'מודל')}
                value={preset}
                onChange={(name) => {
                    setPreset(name);
                    setShape(PRESETS[name]);
                }}
                options={Object.keys(PRESETS).map((name) => ({
                    value: name,
                    label: name,
                }))}
            />
            <div className="my-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Layers', 'שכבות')}
                    value={shape.layers}
                    min={1}
                    max={128}
                    onChange={(layers) => setShape({ ...shape, layers })}
                />
                <Slider
                    label={l('Width d', 'רוחב d')}
                    value={shape.width}
                    min={128}
                    max={16384}
                    step={64}
                    format={(value) => value.toLocaleString('en')}
                    onChange={(width) => setShape({ ...shape, width })}
                />
            </div>
            <div className="mb-4 grid grid-cols-2 gap-2">
                <Stat
                    label={l('Total parameters', 'סך הפרמטרים')}
                    value={format(total)}
                />
                <Stat
                    label={l('Weights at 16 bits', 'משקלים ב-16 ביט')}
                    value={`${((total * 2) / 1e9).toFixed(2)} GB`}
                />
            </div>
            <div className="space-y-2">
                {rows.map(([label, count]) => (
                    <Bar
                        key={label}
                        label={label}
                        fraction={count / total}
                        value={percent(count / total, 1)}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default ParameterCounter;
