import { useEffect, useMemo, useState } from 'react';
import { useLocalized } from '../localized';
import { percent } from '../math';
import {
    createNetwork,
    makeExamples,
    networkLoss,
    predict,
    trainNetwork,
    type Pattern,
} from '../tinyNetwork';
import { Button, Choice, Frame, Slider, Stat } from './kit';

const CELLS = 24;
const STEPS_PER_FRAME = 10;
const MAX_STEPS = 3000;

const NetworkTrainer = () => {
    const { l } = useLocalized();
    const [pattern, setPattern] = useState<Pattern>('corners');
    const [neurons, setNeurons] = useState(2);
    const [seed, setSeed] = useState(1);
    const [network, setNetwork] = useState(() => createNetwork(2, 1));
    const [step, setStep] = useState(0);
    const [running, setRunning] = useState(false);
    const examples = useMemo(() => makeExamples(pattern), [pattern]);
    const active = running && step < MAX_STEPS;

    useEffect(() => {
        if (!active) return;
        const timer = setTimeout(() => {
            setNetwork(trainNetwork(network, examples, STEPS_PER_FRAME));
            setStep(step + STEPS_PER_FRAME);
        }, 30);
        return () => clearTimeout(timer);
    }, [active, examples, network, step]);

    const restart = (count: number, nextSeed: number) => {
        setNeurons(count);
        setSeed(nextSeed);
        setNetwork(createNetwork(count, nextSeed));
        setStep(0);
        setRunning(false);
    };
    const { parameters } = network;
    const correct =
        examples.filter(
            ({ x, y, label }) => predict(parameters, x, y) > 0.5 === !!label
        ).length / examples.length;

    return (
        <Frame
            title={l('Your first network', 'הרשת הראשונה שלכם')}
            hint={l(
                'Everything is calculated live in your browser.',
                'הכול מחושב בזמן אמת בדפדפן שלכם.'
            )}
        >
            <div className="grid gap-5 sm:grid-cols-2">
                <svg
                    viewBox="-1 -1 2 2"
                    className="w-full rounded-lg"
                    role="img"
                    aria-label={l(
                        'Predictions and examples',
                        'חיזויים ודוגמאות'
                    )}
                >
                    {Array.from({ length: CELLS * CELLS }, (_, i) => {
                        const x = ((i % CELLS) + 0.5) / (CELLS / 2) - 1;
                        const y =
                            1 - (Math.floor(i / CELLS) + 0.5) / (CELLS / 2);
                        return (
                            <rect
                                key={i}
                                x={x - 1 / CELLS}
                                y={-y - 1 / CELLS}
                                width={2 / CELLS + 0.004}
                                height={2 / CELLS + 0.004}
                                fill={`color-mix(in srgb, #93c5fd ${Math.round(predict(parameters, x, y) * 100)}%, #fed7aa)`}
                            />
                        );
                    })}
                    {examples.map(({ x, y, label }, i) => (
                        <circle
                            key={i}
                            cx={x}
                            cy={-y}
                            r="0.035"
                            strokeWidth="0.01"
                            className={`stroke-white ${label ? 'fill-blue-700' : 'fill-orange-600'}`}
                        />
                    ))}
                </svg>
                <div className="space-y-4">
                    <Choice
                        label={l('Pattern', 'תבנית')}
                        value={pattern}
                        onChange={(value) => {
                            setPattern(value);
                            restart(neurons, seed);
                        }}
                        options={[
                            {
                                value: 'halves',
                                label: l('Two halves', 'שני חצאים'),
                            },
                            {
                                value: 'corners',
                                label: l('Opposite corners', 'פינות מנוגדות'),
                            },
                            { value: 'circle', label: l('Circle', 'עיגול') },
                        ]}
                    />
                    <Slider
                        label={l('Hidden neurons', 'נוירונים נסתרים')}
                        value={neurons}
                        min={1}
                        max={8}
                        onChange={(value) => restart(value, seed)}
                    />
                    <div className="flex flex-wrap gap-2">
                        <Button
                            primary
                            disabled={step >= MAX_STEPS}
                            onClick={() => setRunning(!running)}
                        >
                            {active ? l('Pause', 'השהיה') : l('Train', 'לאמן')}
                        </Button>
                        <Button onClick={() => restart(neurons, seed + 1)}>
                            {l('New random start', 'התחלה אקראית חדשה')}
                        </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        <Stat label={l('Step', 'צעד')} value={String(step)} />
                        <Stat
                            label={l('Loss', 'הפסד')}
                            value={networkLoss(parameters, examples).toFixed(2)}
                        />
                        <Stat
                            label={l('Correct', 'נכון')}
                            value={percent(correct)}
                        />
                    </div>
                </div>
            </div>
        </Frame>
    );
};

export default NetworkTrainer;
