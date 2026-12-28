import { useState } from 'react';
import { directions, mix } from '../interpretability';
import { useLocalized } from '../localized';
import { dot } from '../math';
import { Frame, Slider } from './kit';

const COLOURS = [
    '#d97706',
    '#2563eb',
    '#db2777',
    '#059669',
    '#7c3aed',
    '#dc2626',
    '#0891b2',
    '#65a30d',
];

const SuperpositionLab = () => {
    const { l } = useLocalized();
    const [count, setCount] = useState(5);
    const [active, setActive] = useState([0]);
    const names = [
        l('Dog', 'כלב'),
        l('Sea', 'ים'),
        l('Music', 'מוזיקה'),
        l('Snow', 'שלג'),
        l('Bread', 'לחם'),
        l('Car', 'מכונית'),
        l('Moon', 'ירח'),
        l('Gold', 'זהב'),
    ];
    const axes = directions(count);
    const on = axes.map((_, i) => (active.includes(i) ? 1 : 0));
    const state = mix(axes, on);
    const readings = axes.map((axis) => dot(axis, state));

    return (
        <Frame
            title={l('Many concepts in two numbers', 'הרבה מושגים בשני מספרים')}
            hint={l(
                'Switch concepts on. The black arrow is their sum, and all that the network can store.',
                'הדליקו מושגים. החץ השחור הוא הסכום שלהם, וזה כל מה שהרשת יכולה לשמור.'
            )}
        >
            <Slider
                label={l('Number of concepts', 'מספר המושגים')}
                value={count}
                min={2}
                max={8}
                onChange={(value) => {
                    setCount(value);
                    setActive(active.filter((i) => i < value));
                }}
            />
            <div className="mt-4 grid items-center gap-5 sm:grid-cols-2">
                <svg
                    viewBox="-1.6 -1.6 3.2 3.2"
                    className="w-full rounded bg-gray-50 dark:bg-gray-900/40"
                    role="img"
                    aria-label={l(
                        'The directions of the concepts and their sum',
                        'הכיוונים של המושגים והסכום שלהם'
                    )}
                >
                    {axes.map(([x, y], i) => (
                        <line
                            key={i}
                            x2={x}
                            y2={-y}
                            stroke={COLOURS[i]}
                            strokeWidth={on[i] ? 0.07 : 0.03}
                            opacity={on[i] ? 1 : 0.5}
                        />
                    ))}
                    <line
                        x2={state[0]}
                        y2={-state[1]}
                        stroke="currentColor"
                        strokeWidth="0.04"
                    />
                    <circle
                        cx={state[0]}
                        cy={-state[1]}
                        r="0.07"
                        fill="currentColor"
                    />
                </svg>
                <ul className="space-y-2" aria-live="polite">
                    {axes.map((_, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                            <button
                                type="button"
                                aria-pressed={!!on[i]}
                                onClick={() =>
                                    setActive(
                                        on[i]
                                            ? active.filter((a) => a !== i)
                                            : [...active, i]
                                    )
                                }
                                className={`w-24 rounded-full border-2 px-2 py-0.5 ${on[i] ? 'font-semibold' : 'opacity-70'}`}
                                style={{ borderColor: COLOURS[i] }}
                            >
                                {on[i] ? '✓ ' : ''}
                                {names[i]}
                            </button>
                            <span className="h-3 flex-1 overflow-hidden rounded bg-gray-100 dark:bg-gray-700">
                                <span
                                    className="block h-full"
                                    style={{
                                        width: `${Math.min(100, Math.max(0, readings[i]) * 60)}%`,
                                        backgroundColor: COLOURS[i],
                                    }}
                                />
                            </span>
                            <span dir="ltr" className="w-12 font-mono text-xs">
                                {(readings[i] + 0).toFixed(2)}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            <p className="mt-4 text-sm">
                {l(
                    'The bars show what can be read back. Bars without a tick are interference. With one active concept it is easy to see which one it is, with three it no longer is.',
                    'העמודות מראות מה אפשר לקרוא בחזרה. עמודות בלי סימון הן הפרעה. כשמושג אחד פעיל קל לראות מי הוא, וכששלושה פעילים כבר לא.'
                )}
            </p>
        </Frame>
    );
};

export default SuperpositionLab;
