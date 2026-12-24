import { useState } from 'react';
import { useLocalized } from '../localized';
import { similarity, words } from '../wordVectors';
import { Button, Frame, Select, Stat } from './kit';

const PRESETS = [
    ['cat', 'dog'],
    ['car', 'automobile'],
    ['hot', 'cold'],
    ['good', 'bad'],
    ['bank', 'money'],
    ['bank', 'river'],
    ['car', 'banana'],
];

const RADIUS = 90;

const SimilarityExplorer = () => {
    const { l } = useLocalized();
    const [first, setFirst] = useState('hot');
    const [second, setSecond] = useState('cold');
    const cosine = Math.min(1, similarity(first, second));
    const angle = Math.acos(cosine);
    const end = (rotation: number) =>
        [
            110 + RADIUS * Math.cos(rotation),
            110 - RADIUS * Math.sin(rotation),
        ] as const;
    const [x, y] = end(angle);

    return (
        <Frame
            title={l('How similar are two words?', 'כמה דומות שתי מילים?')}
            hint={l(
                'Computed from real 100-number vectors. The drawing shows the true angle between them.',
                'מחושב מווקטורים אמיתיים של 100 מספרים. הציור מראה את הזווית האמיתית ביניהם.'
            )}
        >
            <div className="mb-4 flex flex-wrap gap-2">
                {PRESETS.map(([a, b]) => (
                    <Button
                        key={`${a} ${b}`}
                        onClick={() => {
                            setFirst(a);
                            setSecond(b);
                        }}
                    >
                        <bdi>
                            {a} · {b}
                        </bdi>
                    </Button>
                ))}
            </div>
            <div className="grid items-center gap-5 sm:grid-cols-2">
                <div className="space-y-3">
                    <Select
                        label={l('First word', 'מילה ראשונה')}
                        value={first}
                        options={words}
                        onChange={setFirst}
                    />
                    <Select
                        label={l('Second word', 'מילה שנייה')}
                        value={second}
                        options={words}
                        onChange={setSecond}
                    />
                    <div className="grid grid-cols-2 gap-2" aria-live="polite">
                        <Stat
                            label={l('Cosine', 'קוסינוס')}
                            value={cosine.toFixed(2)}
                        />
                        <Stat
                            label={l('Angle', 'זווית')}
                            value={`${Math.round((angle * 180) / Math.PI)}°`}
                        />
                    </div>
                </div>
                <svg
                    viewBox="0 0 280 130"
                    className="w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                    role="img"
                    aria-label={`${first}, ${second}: ${cosine.toFixed(2)}`}
                >
                    <line
                        x1="110"
                        y1="110"
                        x2={110 + RADIUS}
                        y2="110"
                        strokeWidth="4"
                        className="stroke-blue-500"
                    />
                    <line
                        x1="110"
                        y1="110"
                        x2={x}
                        y2={y}
                        strokeWidth="4"
                        className="stroke-amber-500"
                    />
                    <text
                        x={115 + RADIUS}
                        y="114"
                        className="fill-blue-700 text-xs font-semibold dark:fill-blue-300"
                    >
                        {first}
                    </text>
                    <text
                        x={x}
                        y={y - 6}
                        textAnchor="middle"
                        className="fill-amber-700 text-xs font-semibold dark:fill-amber-300"
                    >
                        {second}
                    </text>
                </svg>
            </div>
        </Frame>
    );
};

export default SimilarityExplorer;
