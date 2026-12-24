import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Choice, Frame, Stat } from './kit';

const INPUTS = [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
];
const TARGETS = {
    AND: [0, 0, 0, 1],
    OR: [0, 1, 1, 1],
    XOR: [0, 1, 1, 0],
};
type Problem = keyof typeof TARGETS;

interface State {
    weights: [number, number];
    bias: number;
    epoch: number;
}

const START: State = { weights: [-0.6, 0.4], bias: 0.3, epoch: 0 };
const LEARNING_RATE = 0.2;

const predict = ({ weights, bias }: State, [a, b]: number[]) =>
    weights[0] * a + weights[1] * b + bias > 0 ? 1 : 0;

/** One pass over the four examples with Rosenblatt's update rule. */
const trainEpoch = (state: State, targets: number[]): State => {
    let next = state;
    INPUTS.forEach((input, i) => {
        const change = LEARNING_RATE * (targets[i] - predict(next, input));
        next = {
            ...next,
            weights: [
                next.weights[0] + change * input[0],
                next.weights[1] + change * input[1],
            ],
            bias: next.bias + change,
        };
    });
    return { ...next, epoch: state.epoch + 1 };
};

const toX = (a: number) => 50 + a * 120;
const toY = (b: number) => 170 - b * 120;
const GRID = Array.from({ length: 22 * 22 }, (_, i) => [
    ((i % 22) * 10 + 5 - 50) / 120,
    (170 - (Math.floor(i / 22) * 10 + 5)) / 120,
]);

const PerceptronTrainer = () => {
    const { l } = useLocalized();
    const [problem, setProblem] = useState<Problem>('AND');
    const [state, setState] = useState(START);
    const targets = TARGETS[problem];
    const correct = INPUTS.filter(
        (input, i) => predict(state, input) === targets[i]
    ).length;

    const train = (epochs: number) => {
        let next = state;
        for (let i = 0; i < epochs; i++) next = trainEpoch(next, targets);
        setState(next);
    };

    return (
        <Frame
            title={l('Train a perceptron', 'אימון פרספטרון')}
            hint={l(
                'Filled points should be "yes" (1) and hollow points "no" (0). The blue area is where the perceptron says "yes".',
                'נקודות מלאות צריכות להיות "כן" (1) ונקודות חלולות "לא" (0). באזור הכחול הפרספטרון אומר "כן".'
            )}
        >
            <Choice
                label={l('Problem', 'בעיה')}
                value={problem}
                onChange={(value) => {
                    setProblem(value);
                    setState(START);
                }}
                options={(Object.keys(TARGETS) as Problem[]).map((name) => ({
                    value: name,
                    label: name,
                }))}
            />
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
                <svg
                    viewBox="0 0 220 220"
                    className="mx-auto w-full max-w-72 rounded-lg bg-gray-50 dark:bg-gray-900"
                    role="img"
                    aria-label={l(
                        `${correct} of 4 points are classified correctly`,
                        `${correct} מתוך 4 נקודות מסווגות נכון`
                    )}
                >
                    {GRID.map(
                        (point, i) =>
                            predict(state, point) === 1 && (
                                <rect
                                    key={i}
                                    x={toX(point[0]) - 5}
                                    y={toY(point[1]) - 5}
                                    width="10"
                                    height="10"
                                    className="fill-blue-200 dark:fill-blue-900"
                                />
                            )
                    )}
                    {INPUTS.map((input, i) => (
                        <g key={i}>
                            <circle
                                cx={toX(input[0])}
                                cy={toY(input[1])}
                                r="9"
                                strokeWidth="3"
                                className={`stroke-gray-900 dark:stroke-white ${targets[i] ? 'fill-gray-900 dark:fill-white' : 'fill-white dark:fill-gray-900'}`}
                            />
                            <text
                                x={toX(input[0])}
                                y={toY(input[1]) + 26}
                                textAnchor="middle"
                                className="fill-gray-700 text-[11px] dark:fill-gray-200"
                            >
                                {input.join(', ')}
                            </text>
                        </g>
                    ))}
                </svg>
                <div>
                    <div className="mb-4 grid grid-cols-2 gap-2">
                        <Stat
                            label={l('Correct', 'נכונות')}
                            value={`${correct} / 4`}
                        />
                        <Stat
                            label={l(
                                'Passes over the data',
                                'מעברים על הנתונים'
                            )}
                            value={String(state.epoch)}
                        />
                        <Stat
                            label={l('Weights', 'משקלים')}
                            value={state.weights
                                .map((w) => w.toFixed(1))
                                .join(', ')}
                        />
                        <Stat
                            label={l('Bias', 'הטיה (bias)')}
                            value={state.bias.toFixed(1)}
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button primary onClick={() => train(1)}>
                            {l('Train one pass', 'מעבר אימון אחד')}
                        </Button>
                        <Button onClick={() => train(20)}>
                            {l('Train 20 passes', '20 מעברים')}
                        </Button>
                        <Button onClick={() => setState(START)}>
                            {l('Reset', 'איפוס')}
                        </Button>
                    </div>
                    <p className="mt-3 text-sm" aria-live="polite">
                        {correct === 4 &&
                            l(
                                'Solved: one line separates the points.',
                                'נפתר: קו אחד מפריד בין הנקודות.'
                            )}
                        {problem === 'XOR' &&
                            state.epoch >= 20 &&
                            l(
                                'Still wrong somewhere, and it always will be. No line can do it.',
                                'עדיין יש טעות, ותמיד תהיה. אין קו שמסוגל לזה.'
                            )}
                    </p>
                </div>
            </div>
        </Frame>
    );
};

export default PerceptronTrainer;
