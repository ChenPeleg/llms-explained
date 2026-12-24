import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Choice, Frame, Slider } from './kit';

/** Smooth growth of the accuracy of one step; `scale` runs from 0 to 1. */
const stepAccuracy = (scale: number) =>
    0.3 + 0.69 / (1 + Math.exp(-6 * (scale - 0.45)));
const toX = (scale: number) => 15 + scale * 370;
const toY = (value: number) => 140 - value * 125;

const EmergenceDemo = () => {
    const { l } = useLocalized();
    const [steps, setSteps] = useState(10);
    const [scale, setScale] = useState(0.6);
    const [metric, setMetric] = useState<'exact' | 'partial'>('exact');
    const measured = (s: number) =>
        metric === 'exact' ? stepAccuracy(s) ** steps : stepAccuracy(s);
    const curve = Array.from(
        { length: 101 },
        (_, i) => `${toX(i / 100)},${toY(measured(i / 100))}`
    ).join(' ');

    return (
        <Frame
            title={l('Create your own jump', 'צרו קפיצה משלכם')}
            hint={l(
                'A toy model whose accuracy per step grows smoothly. Only the way of measuring changes.',
                'מודל לדוגמה שהדיוק שלו בכל צעד גדל בצורה חלקה. רק שיטת המדידה משתנה.'
            )}
        >
            <Choice
                label={l('What is counted', 'מה נספר')}
                value={metric}
                onChange={setMetric}
                options={[
                    {
                        value: 'exact',
                        label: l('Only perfect answers', 'רק תשובות מושלמות'),
                    },
                    {
                        value: 'partial',
                        label: l('Every correct step', 'כל צעד נכון'),
                    },
                ]}
            />
            <svg
                viewBox="0 0 400 155"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Measured result by model size',
                    'התוצאה הנמדדת לפי גודל המודל'
                )}
            >
                <path
                    d="M15 10V140H385"
                    fill="none"
                    className="stroke-gray-400"
                />
                <polyline
                    points={curve}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-blue-500"
                />
                <circle
                    cx={toX(scale)}
                    cy={toY(measured(scale))}
                    r="6"
                    className="fill-red-500"
                />
            </svg>
            <div className="grid gap-4 sm:grid-cols-2">
                <Slider
                    label={l('Steps in the task', 'צעדים במשימה')}
                    value={steps}
                    min={1}
                    max={30}
                    onChange={setSteps}
                />
                <Slider
                    label={l(
                        'Model size, from small to large',
                        'גודל המודל, מקטן לגדול'
                    )}
                    value={scale}
                    min={0}
                    max={1}
                    step={0.01}
                    format={(v) => percent(v)}
                    onChange={setScale}
                />
            </div>
            <p className="mt-4 text-sm" aria-live="polite">
                {l('Each step is right', 'כל צעד נכון')}{' '}
                <strong>{percent(stepAccuracy(scale))}</strong>{' '}
                {l('of the time, all', 'מהזמן, וכל')} {steps}{' '}
                {l('together', 'הצעדים יחד')}{' '}
                <strong>{percent(stepAccuracy(scale) ** steps, 1)}</strong>.
            </p>
        </Frame>
    );
};

export default EmergenceDemo;
