import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider } from './kit';

type Point = [number, number];

/** A long valley: 30 times steeper across than along. */
const loss = ([x, y]: Point) => 0.5 * (x * x + 30 * y * y);
const gradient = ([x, y]: Point): Point => [x, 30 * y];
const START: Point = [-4, 1.2];

const descent = (steps: number, rate: number, momentum: number) => {
    const path = [START];
    let velocity: Point = [0, 0];
    for (let i = 0; i < steps; i++) {
        const point = path[path.length - 1];
        const g = gradient(point);
        velocity = [
            momentum * velocity[0] + g[0],
            momentum * velocity[1] + g[1],
        ];
        path.push([
            point[0] - rate * velocity[0],
            point[1] - rate * velocity[1],
        ]);
    }
    return path;
};

const adam = (steps: number, rate: number) => {
    const path = [START];
    const m = [0, 0];
    const v = [0, 0];
    for (let t = 1; t <= steps; t++) {
        const point = path[path.length - 1];
        const g = gradient(point);
        path.push(
            point.map((value, i) => {
                m[i] = 0.9 * m[i] + 0.1 * g[i];
                v[i] = 0.999 * v[i] + 0.001 * g[i] ** 2;
                const mean = m[i] / (1 - 0.9 ** t);
                const square = v[i] / (1 - 0.999 ** t);
                return value - (rate * mean) / (Math.sqrt(square) + 1e-8);
            }) as Point
        );
    }
    return path;
};

const toX = (x: number) => 250 + x * 50;
const toY = (y: number) => 90 - y * 55;

const OptimizerRace = () => {
    const { l } = useLocalized();
    const [steps, setSteps] = useState(10);
    const runners = [
        {
            name: l('Gradient descent', 'ירידת גרדיאנט'),
            path: descent(steps, 0.05, 0),
            color: 'stroke-gray-500 fill-gray-500',
            swatch: 'bg-gray-500',
        },
        {
            name: l('With momentum', 'עם תנע'),
            path: descent(steps, 0.03, 0.8),
            color: 'stroke-amber-500 fill-amber-500',
            swatch: 'bg-amber-500',
        },
        {
            name: 'Adam',
            path: adam(steps, 0.3),
            color: 'stroke-blue-500 fill-blue-500',
            swatch: 'bg-blue-500',
        },
    ];

    return (
        <Frame
            title={l(
                'Three optimizers, one valley',
                'שלושה אופטימייזרים, עמק אחד'
            )}
            hint={l(
                'The ellipses are lines of equal loss, and the goal is in the centre. Each method has a learning rate that suits it.',
                'האליפסות הן קווי הפסד שווה, והמטרה במרכז. לכל שיטה קצב למידה שמתאים לה.'
            )}
        >
            <svg
                viewBox="0 0 500 180"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Paths of the optimizers',
                    'מסלולי האופטימייזרים'
                )}
            >
                {[0.5, 2, 5, 10, 18].map((level) => (
                    <ellipse
                        key={level}
                        cx={toX(0)}
                        cy={toY(0)}
                        rx={Math.sqrt(2 * level) * 50}
                        ry={Math.sqrt((2 * level) / 30) * 55}
                        fill="none"
                        className="stroke-gray-300 dark:stroke-gray-700"
                    />
                ))}
                {runners.map(({ name, path, color }) => (
                    <g key={name} className={color}>
                        <polyline
                            points={path
                                .map(([x, y]) => `${toX(x)},${toY(y)}`)
                                .join(' ')}
                            style={{ fill: 'none' }}
                            strokeWidth="2"
                        />
                        <circle
                            cx={toX(path[path.length - 1][0])}
                            cy={toY(path[path.length - 1][1])}
                            r="5"
                        />
                    </g>
                ))}
            </svg>
            <Slider
                label={l('Steps', 'צעדים')}
                value={steps}
                min={0}
                max={80}
                onChange={setSteps}
            />
            <div className="my-3 flex gap-2">
                <Button
                    primary
                    disabled={steps >= 80}
                    onClick={() => setSteps(Math.min(80, steps + 5))}
                >
                    {l('Five more steps', 'עוד חמישה צעדים')}
                </Button>
            </div>
            <ul className="space-y-1 text-sm">
                {runners.map(({ name, path, swatch }) => (
                    <li key={name} className="flex items-center gap-2">
                        <span className={`size-3 rounded-full ${swatch}`} />
                        {name}: {l('loss', 'הפסד')}{' '}
                        <span dir="ltr" className="font-mono">
                            {loss(path[path.length - 1]).toFixed(3)}
                        </span>
                    </li>
                ))}
            </ul>
        </Frame>
    );
};

export default OptimizerRace;
