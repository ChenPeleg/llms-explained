import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider, Stat } from './kit';

const START = -3.4;
const loss = (x: number) => 0.25 * x * x + 0.6 * Math.sin(1.8 * x) + 0.8;
const slope = (x: number) => 0.5 * x + 1.08 * Math.cos(1.8 * x);
const toX = (x: number) => 200 + x * 45;
const toY = (y: number) => 185 - y * 36;
const CURVE = Array.from({ length: 177 }, (_, i) => {
    const x = -4.4 + i / 20;
    return `${toX(x)},${toY(loss(x))}`;
}).join(' ');

const GradientDescent = () => {
    const { l } = useLocalized();
    const [rate, setRate] = useState(0.3);
    const [path, setPath] = useState([START]);
    const x = path[path.length - 1];
    const lost = Math.abs(x) > 4.4;

    const walk = (steps: number) => {
        const next = [...path];
        for (let i = 0; i < steps; i++) {
            const last = next[next.length - 1];
            if (Math.abs(last) > 4.4) break;
            next.push(last - rate * slope(last));
        }
        setPath(next);
    };

    return (
        <Frame
            title={l('Walk down the hill', 'רדו במורד')}
            hint={l(
                'Each step goes against the slope. There are two valleys, and only one is the deepest.',
                'כל צעד הולך נגד השיפוע. יש שני עמקים, ורק אחד מהם הוא העמוק ביותר.'
            )}
        >
            <Slider
                label={l('Learning rate', 'קצב למידה')}
                value={rate}
                min={0.05}
                max={3}
                step={0.05}
                format={(value) => value.toFixed(2)}
                onChange={(value) => {
                    setRate(value);
                    setPath([START]);
                }}
            />
            <svg
                viewBox="0 0 400 200"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={`x = ${x.toFixed(2)}`}
            >
                <polyline
                    points={CURVE}
                    fill="none"
                    strokeWidth="2.5"
                    className="stroke-gray-500"
                />
                <polyline
                    points={path
                        .map((v) => `${toX(v)},${toY(loss(v))}`)
                        .join(' ')}
                    fill="none"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    className="stroke-blue-500"
                />
                {path.map((v, i) => (
                    <circle
                        key={i}
                        cx={toX(v)}
                        cy={toY(loss(v))}
                        r={i === path.length - 1 ? 7 : 3}
                        className={
                            i === path.length - 1
                                ? 'fill-red-500'
                                : 'fill-blue-500'
                        }
                    />
                ))}
            </svg>
            <div className="mb-4 flex flex-wrap gap-2">
                <Button primary disabled={lost} onClick={() => walk(1)}>
                    {l('One step', 'צעד אחד')}
                </Button>
                <Button disabled={lost} onClick={() => walk(10)}>
                    {l('Ten steps', 'עשרה צעדים')}
                </Button>
                <Button onClick={() => setPath([START])}>
                    {l('Start over', 'מההתחלה')}
                </Button>
            </div>
            <div className="grid grid-cols-3 gap-2" aria-live="polite">
                <Stat
                    label={l('Steps', 'צעדים')}
                    value={String(path.length - 1)}
                />
                <Stat label={l('Loss', 'הפסד')} value={loss(x).toFixed(2)} />
                <Stat label={l('Slope', 'שיפוע')} value={slope(x).toFixed(2)} />
            </div>
            {lost && (
                <p className="mt-3 text-sm font-medium text-red-700 dark:text-red-400">
                    {l(
                        'Off the map! The steps are too large.',
                        'יצאנו מהמפה! הצעדים גדולים מדי.'
                    )}
                </p>
            )}
        </Frame>
    );
};

export default GradientDescent;
