import { useState } from 'react';
import { useLocalized } from '../localized';
import {
    dataPenalty,
    LOSS_FLOOR,
    lossOf,
    optimalSplit,
    scientific,
    short,
    SIZES,
    sizePenalty,
} from '../scaling';
import { Button, Frame, Slider, Stat } from './kit';

const VISIBLE = SIZES.filter((n) => n >= 1e9 && n <= 2e12);
const FIRST = 9;
const LAST = Math.log10(2e12);
const toX = (n: number) =>
    15 + ((Math.log10(n) - FIRST) / (LAST - FIRST)) * 370;
const toY = (penalty: number) => 145 - Math.min(penalty, 0.7) * 195;

const ChinchillaBalance = () => {
    const { l } = useLocalized();
    const [budget, setBudget] = useState(23.8);
    const [size, setSize] = useState(Math.log10(280e9));
    const compute = 10 ** budget;
    const n = 10 ** size;
    const tokens = compute / (6 * n);
    const best = optimalSplit(compute);
    const line = (f: (n: number) => number) =>
        VISIBLE.map((v) => `${toX(v)},${toY(f(v))}`).join(' ');
    const small = l('Too small', 'קטן מדי');
    const unread = l('Read too little', 'קרא מעט מדי');

    return (
        <Frame
            title={l('Find the balance', 'מצאו את האיזון')}
            hint={l(
                'The budget is fixed. Moving right makes the model larger, but it then reads less.',
                'התקציב קבוע. תזוזה ימינה בתרשים מגדילה את המודל, אבל אז הוא קורא פחות.'
            )}
        >
            <div className="grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Budget in FLOPs', 'תקציב ב-FLOPs')}
                    value={budget}
                    min={22}
                    max={26}
                    step={0.1}
                    format={(v) => scientific(10 ** v)}
                    onChange={setBudget}
                />
                <Slider
                    label={l('Parameters', 'פרמטרים')}
                    value={size}
                    min={FIRST}
                    max={12.3}
                    step={0.01}
                    format={(v) => short(10 ** v)}
                    onChange={setSize}
                />
            </div>
            <svg
                viewBox="0 0 400 155"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Both penalties and their sum',
                    'שני הקנסות והסכום שלהם'
                )}
            >
                <polyline
                    points={line(sizePenalty)}
                    fill="none"
                    strokeWidth="2"
                    className="stroke-amber-500"
                />
                <polyline
                    points={line((v) => dataPenalty(compute / (6 * v)))}
                    fill="none"
                    strokeWidth="2"
                    className="stroke-teal-500"
                />
                <polyline
                    points={line(
                        (v) => lossOf(v, compute / (6 * v)) - LOSS_FLOOR
                    )}
                    fill="none"
                    strokeWidth="3.5"
                    className="stroke-blue-600"
                />
                <circle
                    cx={toX(n)}
                    cy={toY(lossOf(n, tokens) - LOSS_FLOOR)}
                    r="6.5"
                    className="fill-red-500"
                />
            </svg>
            <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                {[
                    ['bg-amber-500', small],
                    ['bg-teal-500', unread],
                    ['bg-blue-600', l('Both together', 'שניהם יחד')],
                ].map(([color, label]) => (
                    <li key={label} className="flex items-center gap-1">
                        <span className={`size-3 rounded-sm ${color}`} />
                        {label}
                    </li>
                ))}
            </ul>
            <Button
                primary
                onClick={() => setSize(Math.log10(best.parameters))}
            >
                {l('Jump to the best size', 'לגודל הטוב ביותר')}
            </Button>
            <div className="mt-4 grid grid-cols-3 gap-2" aria-live="polite">
                <Stat label={l('Tokens', 'טוקנים')} value={short(tokens)} />
                <Stat
                    label={l('Tokens per parameter', 'טוקנים לפרמטר')}
                    value={(tokens / n).toFixed(1)}
                />
                <Stat
                    label={l('Loss', 'הפסד')}
                    value={lossOf(n, tokens).toFixed(3)}
                />
            </div>
        </Frame>
    );
};

export default ChinchillaBalance;
