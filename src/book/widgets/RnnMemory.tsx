import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider, Stat } from './kit';

const STEPS = 25;
/** Input after the first word; the same for both copies. */
const LATER_INPUTS = [0.3, -0.5, 0.2, 0.6, -0.4, -0.2, 0.5, 0.1];

const run = (first: number, weight: number) => {
    const states: number[] = [];
    let state = 0;
    for (let t = 0; t < STEPS; t++) {
        const input =
            t === 0 ? first : LATER_INPUTS[(t - 1) % LATER_INPUTS.length];
        state = Math.tanh(weight * state + input);
        states.push(state);
    }
    return states;
};

const toX = (t: number) => 10 + (t / (STEPS - 1)) * 380;
const toY = (value: number) => 70 - value * 60;

const RnnMemory = () => {
    const { l } = useLocalized();
    const [weight, setWeight] = useState(0.6);
    const a = run(1, weight);
    const b = run(-1, weight);
    const lastVisible = a.findLastIndex(
        (value, t) => Math.abs(value - b[t]) > 0.05
    );
    const line = (states: number[], className: string) => (
        <polyline
            points={states.map((v, t) => `${toX(t)},${toY(v)}`).join(' ')}
            fill="none"
            strokeWidth="2.5"
            className={className}
        />
    );

    return (
        <Frame
            title={l(
                'How long does it remember the first word?',
                'כמה זמן היא זוכרת את המילה הראשונה?'
            )}
            hint={l(
                'An RNN with a single number as its state. Blue started with input 1, orange with −1; everything after that is identical.',
                'RNN שהמצב שלה הוא מספר יחיד. הכחולה התחילה עם קלט 1, הכתומה עם \u200e−1; כל השאר זהה.'
            )}
        >
            <Slider
                label={l('Weight W on the old state', 'משקל W על המצב הישן')}
                value={weight}
                min={0}
                max={2}
                step={0.1}
                format={(value) => value.toFixed(1)}
                onChange={setWeight}
            />
            <svg
                viewBox="0 0 400 140"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l('State over time', 'המצב לאורך הזמן')}
            >
                <line
                    x1="0"
                    x2="400"
                    y1={toY(0)}
                    y2={toY(0)}
                    className="stroke-gray-300 dark:stroke-gray-600"
                />
                {line(a, 'stroke-blue-500')}
                {line(b, 'stroke-orange-500')}
            </svg>
            <div aria-live="polite">
                <Stat
                    label={l(
                        'Words until the two can no longer be told apart',
                        'מילים עד שאי אפשר להבחין ביניהן'
                    )}
                    value={
                        lastVisible === STEPS - 1
                            ? `> ${STEPS}`
                            : String(lastVisible + 1)
                    }
                />
            </div>
            {weight > 1 && (
                <p className="mt-3 text-sm">
                    {l(
                        'With a large weight the state gets stuck near 1 or −1. It remembers the first word, but it barely listens to the new ones.',
                        'עם משקל גדול המצב נתקע ליד 1 או \u200e−1. היא זוכרת את המילה הראשונה, אבל כמעט לא מקשיבה לחדשות.'
                    )}
                </p>
            )}
        </Frame>
    );
};

export default RnnMemory;
