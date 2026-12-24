import { useState } from 'react';
import { useLocalized } from '../localized';
import { combine, nearest, words } from '../wordVectors';
import { Bar, Button, Frame, Select } from './kit';

const PRESETS = [
    ['king', 'man', 'woman'],
    ['paris', 'france', 'japan'],
    ['went', 'go', 'eat'],
    ['actor', 'man', 'woman'],
    ['dollar', 'canada', 'japan'],
    ['bigger', 'big', 'small'],
];

const AnalogyLab = () => {
    const { l } = useLocalized();
    const [[a, b, c], setTerms] = useState(PRESETS[0]);
    const [exclude, setExclude] = useState(true);
    const inputs = [a, b, c];
    const results = nearest(
        combine([
            [a, 1],
            [b, -1],
            [c, 1],
        ]),
        5,
        exclude ? inputs : []
    );

    return (
        <Frame
            title={l('Word arithmetic', 'חשבון של מילים')}
            hint={l(
                `The five nearest of ${words.length} words, using real vectors.`,
                `חמש המילים הקרובות ביותר מתוך ${words.length}, עם וקטורים אמיתיים.`
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {PRESETS.map((preset) => (
                    <Button
                        key={preset.join(' ')}
                        onClick={() => setTerms(preset)}
                    >
                        <bdi>
                            {preset[0]} − {preset[1]} + {preset[2]}
                        </bdi>
                    </Button>
                ))}
            </div>
            <div dir="ltr" className="mb-4 grid grid-cols-3 gap-3">
                <Select
                    label={l('Start', 'התחלה')}
                    value={a}
                    options={words}
                    onChange={(word) => setTerms([word, b, c])}
                />
                <Select
                    label={`− ${l('subtract', 'פחות')}`}
                    value={b}
                    options={words}
                    onChange={(word) => setTerms([a, word, c])}
                />
                <Select
                    label={`+ ${l('add', 'ועוד')}`}
                    value={c}
                    options={words}
                    onChange={(word) => setTerms([a, b, word])}
                />
            </div>
            <label className="mb-4 flex items-center gap-2 text-sm">
                <input
                    type="checkbox"
                    className="size-4 accent-blue-600"
                    checked={exclude}
                    onChange={(event) => setExclude(event.target.checked)}
                />
                {l(
                    'Leave out the three input words',
                    'להשמיט את שלוש מילות הקלט'
                )}
            </label>
            <div className="space-y-1.5" aria-live="polite">
                {results.map(({ word, score }, i) => (
                    <Bar
                        key={word}
                        label={word}
                        fraction={Math.max(0, score)}
                        value={score.toFixed(2)}
                        muted={i > 0}
                    />
                ))}
            </div>
        </Frame>
    );
};

export default AnalogyLab;
