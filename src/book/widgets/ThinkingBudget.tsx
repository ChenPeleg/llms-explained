import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Bar, Frame, Slider, Stat } from './kit';

/** Toy curves: success at once, ceiling, and tokens to cover most of it. */
const LEVELS = [
    { base: 0.93, top: 0.98, scale: 150 },
    { base: 0.4, top: 0.92, scale: 1500 },
    { base: 0.03, top: 0.65, scale: 9000 },
];
const PRICE = 10 / 1e6;
const SPEED = 80;

const ThinkingBudget = () => {
    const { l } = useLocalized();
    const [power, setPower] = useState(3);
    const [worth, setWorth] = useState(0.05);
    const tokens = Math.round(10 ** power);
    const names = [
        l('Easy question', 'שאלה קלה'),
        l('Medium', 'בינונית'),
        l('Hard', 'קשה'),
    ];
    const success = (
        { base, top, scale }: (typeof LEVELS)[number],
        n: number
    ) => top - (top - base) * Math.exp(-n / scale);
    // Where a further token costs more than it brings.
    const best = ({ base, top, scale }: (typeof LEVELS)[number]) =>
        Math.max(0, scale * Math.log((worth * (top - base)) / (scale * PRICE)));

    return (
        <Frame
            title={l('How long should it think?', 'כמה זמן לחשוב?')}
            hint={l(
                'Toy curves, with a price of 10 dollars per million tokens.',
                'עקומות לדוגמה, במחיר של 10 דולר למיליון טוקנים.'
            )}
        >
            <div className="mb-5 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Tokens for thinking', 'טוקנים לחשיבה')}
                    value={power}
                    min={1}
                    max={5}
                    step={0.1}
                    format={(v) => Math.round(10 ** v).toLocaleString('en')}
                    onChange={setPower}
                />
                <Slider
                    label={l(
                        'Worth of a correct answer',
                        'השווי של תשובה נכונה'
                    )}
                    value={worth}
                    min={0.01}
                    max={1}
                    step={0.01}
                    format={(v) => `$${v.toFixed(2)}`}
                    onChange={setWorth}
                />
            </div>
            <div className="mb-4 space-y-2" aria-live="polite">
                {LEVELS.map((level, i) => (
                    <Bar
                        key={names[i]}
                        label={names[i]}
                        fraction={success(level, tokens)}
                        value={percent(success(level, tokens))}
                    />
                ))}
            </div>
            <div className="mb-4 grid grid-cols-2 gap-2">
                <Stat
                    label={l('Price per question', 'מחיר לשאלה')}
                    value={`$${(tokens * PRICE).toFixed(4)}`}
                />
                <Stat
                    label={l('Waiting time in seconds', 'זמן המתנה בשניות')}
                    value={(tokens / SPEED).toFixed(tokens < 800 ? 1 : 0)}
                />
            </div>
            <p className="mb-2 text-sm font-semibold">
                {l(
                    'Most worthwhile number of tokens',
                    'מספר הטוקנים המשתלם ביותר'
                )}
            </p>
            <ul className="space-y-1 text-sm">
                {LEVELS.map((level, i) => (
                    <li key={names[i]}>
                        {names[i]}:{' '}
                        <strong>
                            {Math.round(best(level)).toLocaleString('en')}
                        </strong>
                    </li>
                ))}
            </ul>
        </Frame>
    );
};

export default ThinkingBudget;
