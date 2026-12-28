import { useState } from 'react';
import { explain, mix } from '../interpretability';
import { useLocalized } from '../localized';
import { dot, percent } from '../math';
import { Bar, Choice, Frame, Slider } from './kit';

const unit = (v: number[]) => v.map((x) => x / Math.sqrt(dot(v, v)));

/** Seven invented concepts as directions of five neurons. */
const DICTIONARY = [
    [1, 0.7, 0, 0, 0.5],
    [0, 1, 0.8, 0, 0],
    [0.6, 0, 1, 0.5, 0],
    [0, 0.4, 0, 1, 0.8],
    [0.7, 0, 0, 0.9, 0],
    [0, 0, 0.9, 0, 1],
    [0.9, 0.5, 0.6, 0, 0],
].map(unit);

const FeatureDictionary = () => {
    const { l } = useLocalized();
    const [text, setText] = useState(0);
    const [sparsity, setSparsity] = useState(0.1);
    const names = [
        l('Bridges', 'גשרים'),
        l('French', 'צרפתית'),
        l('Law', 'משפטים'),
        l('Cooking', 'בישול'),
        l('Code', 'קוד'),
        l('Sadness', 'עצב'),
        l('Numbers', 'מספרים'),
    ];
    const texts = [
        {
            label: l('A French recipe', 'מתכון בצרפתית'),
            on: [0, 1, 0, 1, 0, 0, 0],
        },
        {
            label: l('A sad court case', 'משפט עצוב בבית הדין'),
            on: [0, 0, 1, 0, 0, 1, 0],
        },
        {
            label: l('A program about bridges', 'תוכנה על גשרים'),
            on: [1, 0, 0, 0, 1, 0, 0],
        },
    ];
    const neurons = mix(DICTIONARY, texts[text].on);
    const found = explain(neurons, DICTIONARY, sparsity);
    const rebuilt = mix(DICTIONARY, found);
    const rest = neurons.map((v, i) => v - rebuilt[i]);
    const lost = Math.sqrt(dot(rest, rest) / dot(neurons, neurons));

    return (
        <Frame
            title={l('From neurons to concepts', 'מנוירונים למושגים')}
            hint={l(
                'A made-up model with 5 neurons and 7 concepts. The dictionary is already known here.',
                'מודל מומצא עם 5 נוירונים ו-7 מושגים. כאן המילון כבר ידוע.'
            )}
        >
            <Choice
                label={l('Text', 'טקסט')}
                value={text}
                onChange={setText}
                options={texts.map(({ label }, value) => ({ value, label }))}
            />
            <div className="my-4">
                <Slider
                    label={l('How strictly to save', 'כמה בקפדנות לחסוך')}
                    value={sparsity}
                    min={0}
                    max={1.5}
                    step={0.05}
                    format={(v) => v.toFixed(2)}
                    onChange={setSparsity}
                />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                    <p className="text-sm font-semibold">
                        {l('What the neurons show', 'מה הנוירונים מראים')}
                    </p>
                    {neurons.map((value, i) => (
                        <Bar
                            key={i}
                            label={`${l('Neuron', 'נוירון')} ${i + 1}`}
                            fraction={value / 1.5}
                            value={value.toFixed(2)}
                        />
                    ))}
                </div>
                <div className="space-y-2" aria-live="polite">
                    <p className="text-sm font-semibold">
                        {l('What the dictionary finds', 'מה המילון מוצא')}
                    </p>
                    {found.map((value, i) => (
                        <Bar
                            key={names[i]}
                            label={names[i]}
                            fraction={value / 1.5}
                            value={value.toFixed(2)}
                            muted={value < 0.02}
                        />
                    ))}
                </div>
            </div>
            <p className="mt-4 text-sm" aria-live="polite">
                {l(
                    `Lost when putting it back together: ${percent(lost)}. If you save too strictly, the concepts disappear.`,
                    `הלך לאיבוד בהרכבה מחדש: ${percent(lost)}. אם חוסכים בקפדנות יתר, המושגים נעלמים.`
                )}
            </p>
        </Frame>
    );
};

export default FeatureDictionary;
