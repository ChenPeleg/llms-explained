import { useState } from 'react';
import { useLocalized } from '../localized';
import { Choice, Frame, Slider, Stat } from './kit';

const DEGREES = Math.PI / 180;
/** Directions of the two arrows before any rotation. */
const QUERY_ANGLE = 40;
const KEY_ANGLE = 10;

const RopeRotation = () => {
    const { l } = useLocalized();
    const [query, setQuery] = useState(12);
    const [distance, setDistance] = useState(2);
    const [speed, setSpeed] = useState('20');
    const theta = Number(speed);
    const key = query - distance;
    const queryAngle = QUERY_ANGLE + query * theta;
    const keyAngle = KEY_ANGLE + key * theta;
    const score = Math.cos((queryAngle - keyAngle) * DEGREES);

    const arrow = (angle: number, color: string, label: string) => {
        const x = Math.cos(angle * DEGREES);
        const y = -Math.sin(angle * DEGREES);
        return (
            <g className={color}>
                <line
                    x1="0"
                    y1="0"
                    x2={x * 72}
                    y2={y * 72}
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
                <circle cx={x * 72} cy={y * 72} r="5" fill="currentColor" />
                <text
                    x={x * 90}
                    y={y * 90 + 5}
                    textAnchor="middle"
                    fill="currentColor"
                    className="text-sm font-bold"
                >
                    {label}
                </text>
            </g>
        );
    };

    return (
        <Frame
            title={l('Rotate by position', 'לסובב לפי המיקום')}
            hint={l(
                'One pair of dimensions of a query and a key, each turned according to its position.',
                'זוג ממדים אחד של שאילתה ושל מפתח, כל אחד מסובב לפי המיקום שלו.'
            )}
        >
            <div className="grid items-center gap-5 sm:grid-cols-2">
                <svg
                    viewBox="-105 -105 210 210"
                    className="mx-auto w-full max-w-64"
                    role="img"
                    aria-label={`q ${queryAngle % 360}°, k ${keyAngle % 360}°`}
                >
                    <circle
                        r="72"
                        fill="none"
                        className="stroke-gray-300 dark:stroke-gray-600"
                    />
                    {arrow(queryAngle, 'text-blue-600 dark:text-blue-400', 'q')}
                    {arrow(keyAngle, 'text-amber-600 dark:text-amber-400', 'k')}
                </svg>
                <div className="space-y-4">
                    <Slider
                        label={l('Position of the query', 'מיקום השאילתה')}
                        value={query}
                        min={10}
                        max={40}
                        onChange={setQuery}
                    />
                    <Slider
                        label={l(
                            'The key is this far before it',
                            'המפתח נמצא במרחק הזה לפניה'
                        )}
                        value={distance}
                        min={0}
                        max={10}
                        onChange={setDistance}
                    />
                    <Choice
                        label={l('Rotation per position', 'סיבוב לכל מיקום')}
                        value={speed}
                        onChange={setSpeed}
                        options={['1', '5', '20'].map((value) => ({
                            value,
                            label: `${value}°`,
                        }))}
                    />
                    <div className="grid grid-cols-2 gap-2" aria-live="polite">
                        <Stat
                            label={l('Positions', 'מיקומים')}
                            value={`${query}, ${key}`}
                        />
                        <Stat
                            label={l('Score q · k', 'ציון q · k')}
                            value={score.toFixed(3)}
                        />
                    </div>
                </div>
            </div>
        </Frame>
    );
};

export default RopeRotation;
