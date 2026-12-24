import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider, Stat } from './kit';

/** Answer lengths from 0 to 10 and how good they really are. */
const LENGTHS = Array.from({ length: 101 }, (_, i) => i / 10);
const quality = (x: number) => 10 * Math.exp(-((x - 4.5) ** 2) / 7);
const start = (x: number) => Math.exp(-((x - 2.2) ** 2) / 2.6);
const MAX_PRESSURE = 5;

/** The exact optimum of "reward minus β·KL", where pressure is 1/β. */
const policy = (pressure: number) => {
    const weights = LENGTHS.map((x) => start(x) * Math.exp(pressure * x));
    const total = weights.reduce((a, b) => a + b, 0);
    return weights.map((w) => w / total);
};
const average = (probabilities: number[], f: (x: number) => number) =>
    probabilities.reduce((sum, p, i) => sum + p * f(LENGTHS[i]), 0);

const STEPS = Array.from({ length: 51 }, (_, i) => {
    const probabilities = policy((i / 50) * MAX_PRESSURE);
    return {
        measured: average(probabilities, (x) => x),
        real: average(probabilities, quality),
    };
});

const RewardHacking = () => {
    const { l } = useLocalized();
    const [pressure, setPressure] = useState(0);
    const probabilities = policy(pressure);
    const peak = Math.max(...probabilities);
    const toX = (i: number) => 15 + i * 3.7;
    const shape = (values: number[], max: number) =>
        `M15,120 ${values.map((v, i) => `L${toX(i)},${120 - (v / max) * 100}`).join(' ')} L385,120Z`;
    const line = (key: 'measured' | 'real') =>
        STEPS.map((s, i) => `${15 + i * 7.4},${110 - s[key] * 10}`).join(' ');
    const now = {
        measured: average(probabilities, (x) => x),
        real: average(probabilities, quality),
    };
    const beginning = policy(0);

    return (
        <Frame
            title={l('Too much of a good thing', 'יותר מדי מדבר טוב')}
            hint={l(
                'Toy example. The reward model rates length; people like medium answers.',
                'דוגמה פשוטה. מודל התגמול נותן ציון לפי אורך; אנשים אוהבים תשובות בינוניות.'
            )}
        >
            <Slider
                label={l(
                    'Pressure on the reward (1/β)',
                    'הלחץ על התגמול (\u20661/β\u2069)'
                )}
                value={pressure}
                min={0}
                max={MAX_PRESSURE}
                step={0.1}
                format={(v) => v.toFixed(1)}
                onChange={setPressure}
            />
            <p className="mt-4 mb-1 text-sm font-semibold">
                {l(
                    'How long are the answers? (short to long)',
                    'מה אורך התשובות? (משמאל לימין: מקצרות לארוכות)'
                )}
            </p>
            <svg
                viewBox="0 0 400 128"
                className="w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Distribution of answer lengths',
                    'התפלגות אורכי התשובות'
                )}
            >
                <path
                    d={shape(beginning, Math.max(...beginning))}
                    className="fill-gray-300 dark:fill-gray-700"
                />
                <path
                    d={shape(probabilities, peak)}
                    className="fill-blue-500/60"
                />
            </svg>
            <p className="mt-4 mb-1 text-sm font-semibold">
                {l('Results as the pressure grows', 'התוצאות ככל שהלחץ גדל')}
            </p>
            <svg
                viewBox="0 0 400 118"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Measured reward and real quality',
                    'תגמול נמדד ואיכות אמיתית'
                )}
            >
                <line
                    x1={15 + (pressure / MAX_PRESSURE) * 370}
                    x2={15 + (pressure / MAX_PRESSURE) * 370}
                    y1="0"
                    y2="118"
                    strokeDasharray="4 3"
                    className="stroke-gray-400"
                />
                <polyline
                    points={line('measured')}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-amber-500"
                />
                <polyline
                    points={line('real')}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-green-600"
                />
            </svg>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Measured reward (amber)', 'תגמול נמדד (כתום)')}
                    value={now.measured.toFixed(1)}
                />
                <Stat
                    label={l('Real quality (green)', 'איכות אמיתית (ירוק)')}
                    value={now.real.toFixed(1)}
                />
            </div>
        </Frame>
    );
};

export default RewardHacking;
