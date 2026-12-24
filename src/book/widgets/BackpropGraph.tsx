import { useState } from 'react';
import { useLocalized } from '../localized';
import { Button, Frame, Slider } from './kit';

const show = (value: number) =>
    (Math.abs(value) < 0.005 ? 0 : value).toFixed(2);

const BackpropGraph = () => {
    const { l } = useLocalized();
    const [x, setX] = useState(2);
    const [w, setW] = useState(-1);
    const [b, setB] = useState(1);
    const [target, setTarget] = useState(3);
    const [backward, setBackward] = useState(false);

    const product = w * x;
    const output = product + b;
    const error = output - target;
    const loss = error * error;
    const outputGradient = 2 * error;

    const nodes = [
        { name: 'x', value: x, gradient: outputGradient * w, at: [45, 40] },
        { name: 'w', value: w, gradient: outputGradient * x, at: [45, 110] },
        { name: 'b', value: b, gradient: outputGradient, at: [170, 150] },
        {
            name: 'w·x',
            value: product,
            gradient: outputGradient,
            at: [170, 75],
        },
        { name: 'y', value: output, gradient: outputGradient, at: [295, 110] },
        { name: 'L', value: loss, gradient: 1, at: [415, 110] },
    ] as const;
    const edges = [
        [0, 3],
        [1, 3],
        [3, 4],
        [2, 4],
        [4, 5],
    ];

    return (
        <Frame
            title={l('Follow the gradient', 'עקבו אחרי הגרדיאנט')}
            hint={l(
                'Output y = w·x + b, loss L = (y − target)². Blue numbers are values, red ones are gradients of L.',
                'פלט \u200ey = w·x + b\u200e, הפסד \u200eL = (y − target)²\u200e. המספרים הכחולים הם ערכים, והאדומים הם גרדיאנטים של L.'
            )}
        >
            <div className="mb-4 grid gap-3 sm:grid-cols-4">
                {(
                    [
                        [l('Input x', 'קלט x'), x, setX],
                        [l('Weight w', 'משקל w'), w, setW],
                        [l('Bias b', 'היסט b'), b, setB],
                        [l('Target', 'מטרה'), target, setTarget],
                    ] as const
                ).map(([label, value, set]) => (
                    <Slider
                        key={label}
                        label={label}
                        value={value}
                        min={-4}
                        max={4}
                        step={0.1}
                        format={(v) => v.toFixed(1)}
                        onChange={set}
                    />
                ))}
            </div>
            <svg
                viewBox="0 0 460 190"
                className="mb-4 w-full rounded-lg bg-gray-50 dark:bg-gray-900"
                role="img"
                aria-label={`L = ${show(loss)}`}
            >
                {edges.map(([from, to]) => (
                    <line
                        key={`${from}-${to}`}
                        x1={nodes[from].at[0]}
                        y1={nodes[from].at[1]}
                        x2={nodes[to].at[0]}
                        y2={nodes[to].at[1]}
                        strokeWidth="2"
                        className={
                            backward ? 'stroke-red-400' : 'stroke-gray-400'
                        }
                    />
                ))}
                {nodes.map(({ name, value, gradient, at: [cx, cy] }) => (
                    <g key={name} textAnchor="middle">
                        <rect
                            x={cx - 36}
                            y={cy - 24}
                            width="72"
                            height={backward ? 54 : 40}
                            rx="8"
                            className="fill-white stroke-gray-400 dark:fill-gray-800"
                        />
                        <text
                            x={cx}
                            y={cy - 9}
                            className="fill-current text-[12px] font-bold"
                        >
                            {name}
                        </text>
                        <text
                            x={cx}
                            y={cy + 8}
                            className="fill-blue-700 font-mono text-[12px] dark:fill-blue-300"
                        >
                            {show(value)}
                        </text>
                        {backward && (
                            <text
                                x={cx}
                                y={cy + 24}
                                className="fill-red-700 font-mono text-[12px] dark:fill-red-400"
                            >
                                {show(gradient)}
                            </text>
                        )}
                    </g>
                ))}
            </svg>
            <div className="flex flex-wrap gap-2">
                <Button primary onClick={() => setBackward(!backward)}>
                    {backward
                        ? l('Hide the gradients', 'הסתרת הגרדיאנטים')
                        : l('Run backward', 'מעבר לאחור')}
                </Button>
                <Button
                    disabled={!backward}
                    onClick={() => {
                        const clamp = (value: number) =>
                            Math.min(4, Math.max(-4, value));
                        setW(clamp(w - 0.05 * outputGradient * x));
                        setB(clamp(b - 0.05 * outputGradient));
                    }}
                >
                    {l('Adjust w and b a little', 'כוונון קטן של w ו-b')}
                </Button>
            </div>
        </Frame>
    );
};

export default BackpropGraph;
