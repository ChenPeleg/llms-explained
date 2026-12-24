import { useState } from 'react';
import { useLocalized } from '../localized';
import {
    LOSS_FLOOR,
    lossOf,
    optimalSplit,
    scientific,
    short,
} from '../scaling';
import { Frame, Slider, Stat } from './kit';

const MIN = 19;
const MAX = 27;
const lossAt = (exponent: number) => {
    const { parameters, tokens } = optimalSplit(10 ** exponent);
    return lossOf(parameters, tokens);
};
const LOSSES = Array.from({ length: 81 }, (_, i) => lossAt(MIN + i / 10));
const TOP = LOSSES[0];
const toX = (exponent: number) => 15 + ((exponent - MIN) / (MAX - MIN)) * 370;
const toY = (loss: number) =>
    130 - ((loss - LOSS_FLOOR) / (TOP - LOSS_FLOOR)) * 115;
const CURVE = LOSSES.map((loss, i) => `${toX(MIN + i / 10)},${toY(loss)}`).join(
    ' '
);

const ScalingExplorer = () => {
    const { l } = useLocalized();
    const [exponent, setExponent] = useState(23);
    const { parameters, tokens } = optimalSplit(10 ** exponent);
    const loss = lossAt(exponent);
    const gain = 1 - lossAt(exponent + 1) / loss;

    return (
        <Frame
            title={l('What does a budget buy?', 'מה קונה תקציב?')}
            hint={l(
                'Calculated with a published fit. The dashed line is the floor that no model can go below.',
                'מחושב לפי התאמה שפורסמה. הקו המקווקו הוא הרצפה שאף מודל לא יכול לרדת מתחתיה.'
            )}
        >
            <Slider
                label={l('Training compute, in FLOPs', 'חישוב לאימון, ב-FLOPs')}
                value={exponent}
                min={MIN}
                max={MAX - 1}
                step={0.1}
                format={(value) => scientific(10 ** value)}
                onChange={setExponent}
            />
            <svg
                viewBox="0 0 400 145"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l('Loss by compute', 'ההפסד לפי החישוב')}
            >
                <line
                    x1="15"
                    x2="385"
                    y1={toY(LOSS_FLOOR)}
                    y2={toY(LOSS_FLOOR)}
                    strokeDasharray="5 4"
                    className="stroke-gray-400"
                />
                <polyline
                    points={CURVE}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-blue-500"
                />
                <circle
                    cx={toX(exponent)}
                    cy={toY(loss)}
                    r="6"
                    className="fill-red-500"
                />
            </svg>
            <div
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
                aria-live="polite"
            >
                <Stat
                    label={l('Best size', 'הגודל הטוב ביותר')}
                    value={short(parameters)}
                />
                <Stat
                    label={l('Tokens to read', 'טוקנים לקריאה')}
                    value={short(tokens)}
                />
                <Stat label={l('Loss', 'הפסד')} value={loss.toFixed(2)} />
                <Stat
                    label={l('Gain from 10 times more', 'רווח מפי 10 יותר')}
                    value={`${(gain * 100).toFixed(1)}%`}
                />
            </div>
        </Frame>
    );
};

export default ScalingExplorer;
