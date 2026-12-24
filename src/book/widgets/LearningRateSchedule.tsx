import { useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import { Choice, Frame, Slider, Stat } from './kit';

type Shape = 'cosine' | 'linear' | 'constant';

const LearningRateSchedule = () => {
    const { l } = useLocalized();
    const [warmup, setWarmup] = useState(0.1);
    const [floor, setFloor] = useState(0.1);
    const [shape, setShape] = useState<Shape>('cosine');
    const [position, setPosition] = useState(0.5);

    const rate = (t: number) => {
        if (t < warmup) return t / warmup;
        const progress = (t - warmup) / (1 - warmup);
        const remaining =
            shape === 'cosine'
                ? (1 + Math.cos(Math.PI * progress)) / 2
                : shape === 'linear'
                  ? 1 - progress
                  : 1;
        return floor + (1 - floor) * remaining;
    };
    const toX = (t: number) => 10 + t * 380;
    const toY = (value: number) => 130 - value * 115;
    const curve = Array.from(
        { length: 201 },
        (_, i) => `${toX(i / 200)},${toY(rate(i / 200))}`
    ).join(' ');

    return (
        <Frame
            title={l('Design a schedule', 'תכננו לוח זמנים')}
            hint={l(
                'Height is the learning rate, relative to its peak.',
                'הגובה הוא קצב הלמידה, ביחס לשיא שלו.'
            )}
        >
            <Choice
                label={l('Shape after the warmup', 'הצורה אחרי החימום')}
                value={shape}
                onChange={setShape}
                options={[
                    { value: 'cosine', label: l('Cosine', 'קוסינוס') },
                    { value: 'linear', label: l('Linear', 'ליניארי') },
                    { value: 'constant', label: l('Constant', 'קבוע') },
                ]}
            />
            <svg
                viewBox="0 0 400 140"
                className="my-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={l(
                    'Learning rate over time',
                    'קצב הלמידה לאורך זמן'
                )}
            >
                <line
                    x1="10"
                    x2="390"
                    y1={toY(0)}
                    y2={toY(0)}
                    className="stroke-gray-400"
                />
                <polyline
                    points={curve}
                    fill="none"
                    strokeWidth="3"
                    className="stroke-blue-500"
                />
                <circle
                    cx={toX(position)}
                    cy={toY(rate(position))}
                    r="6"
                    className="fill-red-500"
                />
            </svg>
            <div className="mb-4 grid gap-4 sm:grid-cols-3">
                <Slider
                    label={l('Warmup', 'חימום')}
                    value={warmup}
                    min={0.01}
                    max={0.3}
                    step={0.01}
                    format={(value) => percent(value)}
                    onChange={setWarmup}
                />
                <Slider
                    label={l('Final level', 'רמה סופית')}
                    value={floor}
                    min={0}
                    max={1}
                    step={0.05}
                    format={(value) => percent(value)}
                    onChange={setFloor}
                />
                <Slider
                    label={l('Look at this moment', 'הסתכלו על הרגע הזה')}
                    value={position}
                    min={0}
                    max={1}
                    step={0.01}
                    format={(value) => percent(value)}
                    onChange={setPosition}
                />
            </div>
            <div aria-live="polite">
                <Stat
                    label={l(
                        'Learning rate now, of the peak',
                        'קצב הלמידה כעת, מתוך השיא'
                    )}
                    value={percent(rate(position))}
                />
            </div>
        </Frame>
    );
};

export default LearningRateSchedule;
