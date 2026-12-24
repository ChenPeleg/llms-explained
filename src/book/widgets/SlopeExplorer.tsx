import { useState } from 'react';
import { useLocalized } from '../localized';
import { Frame, Slider, Stat } from './kit';

const f = (x: number) => 0.1 * x ** 3 - 0.9 * x + 2;
const derivative = (x: number) => 0.3 * x * x - 0.9;
const toX = (x: number) => 200 + x * 50;
const toY = (y: number) => 175 - y * 34;
const CURVE = Array.from({ length: 161 }, (_, i) => {
    const x = -4 + i / 20;
    return `${toX(x)},${toY(f(x))}`;
}).join(' ');

const SlopeExplorer = () => {
    const { l } = useLocalized();
    const [x, setX] = useState(-2.5);
    const [h, setH] = useState(1.5);
    const slope = (f(x + h) - f(x)) / h;
    const line = (at: number) => f(x) + slope * (at - x);

    return (
        <Frame
            title={l('From two points to a slope', 'משתי נקודות לשיפוע')}
            hint={l(
                'The line runs through the points at x and x + h.',
                'הקו עובר דרך הנקודות \u2066x\u2069 ו-\u2066x + h\u2069.'
            )}
        >
            <svg
                viewBox="0 0 400 190"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Curve with a line through two points',
                    'עקומה עם קו דרך שתי נקודות'
                )}
            >
                <line
                    x1="0"
                    x2="400"
                    y1={toY(0)}
                    y2={toY(0)}
                    className="stroke-gray-400"
                />
                <polyline
                    points={CURVE}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-gray-600 dark:stroke-gray-300"
                />
                <line
                    x1={toX(-4)}
                    y1={toY(line(-4))}
                    x2={toX(4)}
                    y2={toY(line(4))}
                    strokeWidth="2"
                    className="stroke-blue-500"
                />
                <circle
                    cx={toX(x)}
                    cy={toY(f(x))}
                    r="6"
                    className="fill-red-500"
                />
                <circle
                    cx={toX(x + h)}
                    cy={toY(f(x + h))}
                    r="4.5"
                    className="fill-amber-500"
                />
            </svg>
            <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Point x', 'הנקודה x')}
                    value={x}
                    min={-3.5}
                    max={3.5}
                    step={0.1}
                    format={(v) => v.toFixed(1)}
                    onChange={setX}
                />
                <Slider
                    label={l('Distance h', 'המרחק h')}
                    value={h}
                    min={0.01}
                    max={2}
                    step={0.01}
                    format={(v) => v.toFixed(2)}
                    onChange={setH}
                />
            </div>
            <div className="grid grid-cols-2 gap-2" aria-live="polite">
                <Stat
                    label={l('Slope of the line', 'שיפוע הקו')}
                    value={slope.toFixed(2)}
                />
                <Stat
                    label={l('Exact derivative', 'הנגזרת המדויקת')}
                    value={derivative(x).toFixed(2)}
                />
            </div>
        </Frame>
    );
};

export default SlopeExplorer;
